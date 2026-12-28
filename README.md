# The Pizza Company Myanmar · QR menu

One public, bilingual restaurant menu and a staff workspace in Next.js 16, TypeScript, Tailwind and MySQL 8.4. Customers scan a permanent URL and browse without an account. Ordering, checkout and branch-specific pricing are outside this version.

[Mobile preview](docs/mobile.png) · [Staff dashboard preview](docs/dashboard.png) · [PM2 and external MySQL](PM2.md) · [Docker deployment](DEPLOYMENT.md)

![Sample public menu](docs/menu.png)

## Initial setup and run locally

You need Node.js 24 or newer and npm. With an existing MySQL database, follow the [PM2 guide](PM2.md). The local database setup below uses Docker Compose v2 (Docker Desktop on Windows).

If `.env` does not exist yet, copy the template. In PowerShell:

```powershell
Copy-Item .env.example .env
```

On macOS or Linux, use `cp .env.example .env`. Do not overwrite an existing `.env`.

Before starting the app, edit `.env` and set:

- `MYSQL_ROOT_PASSWORD`, `MYSQL_PASSWORD` and `AUTH_SECRET` to three different random secrets. You can generate them with Node.js by running `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"` three times.
- `DATABASE_URL` to use the exact same password as `MYSQL_PASSWORD`, replacing `REPLACE_WITH_MYSQL_PASSWORD`. Keep the password URL-safe; the generated hex value is suitable.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` for the first administrator. Use a password with at least 12 characters and at most 72 UTF-8 bytes.
- `AUTH_URL` as `http://localhost:3000` for local development.

Leave the four `R2_*` values blank to store uploads in the persistent local uploads directory. Keep `.env` private; it is ignored by Git.

Install dependencies, create the database schema, add the initial admin account and sample menu, then start the app:

```sh
npm ci
npx prisma generate
docker compose up -d --wait db
npm run db:migrate
npm run db:seed -- --demo
npm run dev
```

Open [the public menu](http://localhost:3000/menu) or [sign in](http://localhost:3000/admin/login). To start with a blank menu instead, omit `-- --demo` from the seed command. The seed skips sample products if categories already exist and never changes the password or role of an existing account. Remove bootstrap credentials from the environment after setup on a real server.

The optional demo includes 48 items in six categories, with prices and [photos from the supplied menu](PHOTOS.md). Review the descriptions, Myanmar translations, best-seller selections and prices before publishing.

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

Use [PM2 with external MySQL](PM2.md) or [Docker Compose](DEPLOYMENT.md). Configure a permanent public HTTPS origin before distributing codes. A phone scanning a localhost QR code would try to open its own loopback address.
