# The Pizza Company Myanmar · QR menu

One public, bilingual restaurant menu and a staff workspace in Next.js 16, TypeScript, Tailwind and MySQL 8.4. Customers scan a permanent URL and browse without an account. Ordering, checkout and branch-specific pricing are outside this version.

[Mobile preview](docs/mobile.png) · [Staff dashboard preview](docs/dashboard.png) · [Deployment and backups](DEPLOYMENT.md)

![Sample public menu](docs/menu.png)

## Run locally

Use Node.js 24, npm and Docker Compose v2. Clone the project, then run these commands in its root.

```sh
cp .env.example .env
chmod 600 .env
npm ci
npx prisma generate
```

Edit `.env` before starting MySQL.

- Generate three independent secrets using `openssl rand -hex 32` for `MYSQL_ROOT_PASSWORD`, `MYSQL_PASSWORD` and `AUTH_SECRET`.
- Replace `REPLACE_WITH_MYSQL_PASSWORD` inside `DATABASE_URL` with the same hex value used for `MYSQL_PASSWORD`.
- Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` to your own initial login. Use at least 12 characters and at most 72 UTF-8 bytes. Keep `AUTH_URL=http://localhost:3000` for development.

```sh
docker compose up -d --wait db
npm run db:migrate
npm run db:seed -- --demo
npm run dev
```

Open [the public menu](http://localhost:3000/menu) or [sign in](http://localhost:3000/admin/login). Omit `-- --demo` for a blank menu. The seed skips sample products if categories already exist. It never changes the password or role of an existing account. Remove bootstrap credentials from the environment after setup on a real server.

The optional demo includes the transcribed pizza, pasta, appetizers and pizza puff items from pages 1–10, plus beverages and soft drinks from pages 11–12. Food items use printed MMK prices and explicit pizza size/crust variants; missing combinations are omitted. Product photography is not inferred from the composite menu spreads. To upgrade an earlier demo, run `npm run db:drinks` once. It adds missing drinks, retains existing products by slug and moves the two original sample drinks to drafts. Older sample dishes and [stock photos](PHOTOS.md) remain illustrative. To add printed food items to an existing demo, run `npm run db:printed-menu`; existing slugs, prices and staff edits are preserved. Review the Myanmar translations and remaining menu data before going live.

## Managing the menu

| Area | Staff workflow |
| --- | --- |
| Categories | Create sections, supply Myanmar labels and order them by display number. Move products before deleting a section. |
| Menu items | Start with a draft. Set a price in whole kyat or enter size and crust combinations. The lowest variant sets the starting price. Publish when ready and toggle sold out from the list. |
| Promotions | Choose one discount per product, optionally scheduled in Myanmar time. It applies to every variant. |
| Banners | Upload a photo and optionally link a product. A banner linked to a draft stays hidden. Deleting an item unlinks and deactivates its banners. |
| QR codes | Download PNG or SVG. The code points to `AUTH_URL` plus `/menu`. The next page load picks up menu edits without another print run. |
| Settings and users | Administrators manage the name, logo, staff accounts and roles. Editors manage the menu and QR downloads. |

![Staff dashboard](docs/dashboard.png)

The public routes are `/`, `/menu` and `/menu/[slug]`. Names and descriptions fall back to English. Listed prices use MMK. Images are limited to 5 MiB JPEG, PNG or WebP files and re-encoded to WebP. Use a persistent uploads directory or private R2 bucket. Treat uploaded images as public even when the associated item is a draft. Removing a menu record does not erase its files.

## Check the application

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Run the browser suite only with a **disposable local demo database** and local uploads. It creates test records, changes settings and expects the seeded prices. Keep the initial admin credentials in the local `.env` for this test. Stop the development server first. Playwright starts the production build on port 3000.

```sh
npx playwright install chromium
npm run test:e2e
```

To use an existing Chromium installation, set `CHROMIUM_PATH` to its executable instead. The unit tests also decode a generated QR PNG to verify its destination.

## Production

Follow [DEPLOYMENT.md](DEPLOYMENT.md) for the web container, secrets, migrations, HTTPS, image storage and backups. Configure a permanent public HTTPS origin before distributing codes. A phone scanning a localhost QR code would try to open its own loopback address.
