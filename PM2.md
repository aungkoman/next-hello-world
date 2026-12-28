# PM2 and external MySQL

Use a Linux server with Node.js 24, npm and a dedicated MySQL 8 database. Run these commands from the project root as the account that will run the app.

## First deployment

```sh
npm install --global pm2@6
npm ci --include=dev
umask 077
cp -n .env.example .env
chmod 600 .env
openssl rand -hex 32
```

Edit `.env` on the server. Next.js and Prisma both read this file.

- Set `DATABASE_URL` to the provider's Prisma MySQL URL, including its TLS parameters. The format is `mysql://USER:PASSWORD@HOST:3306/DATABASE`. Percent-encode special characters in credentials. Allow connections from the app server and use an account with migration privileges for setup.
- Leave `MYSQL_ROOT_PASSWORD` and `MYSQL_PASSWORD` blank. They only configure Docker Compose.
- Set `AUTH_SECRET` to the random value generated above and `AUTH_URL` to the public origin, such as `https://menu.example.com`.
- Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` for the first administrator. Use at least 12 characters and at most 72 bytes.
- Keep `uploads/` writable and persistent across deployments, or configure all four R2 values. Back up uploaded files separately from MySQL.

Confirm the database destination and back up any existing data before applying migrations.

```sh
npm run build
npm run db:migrate
npm run db:seed -- --demo
```

The demo flag adds the 48-item menu only when there are no categories. Omit `-- --demo` for an empty menu. Remove the two bootstrap admin values from `.env` after setup.

```sh
pm2 start ecosystem.config.js
curl -fsS http://127.0.0.1:3000/menu > /dev/null
pm2 save
pm2 startup
```

Run the startup command PM2 prints to enable automatic startup after a reboot. The app uses one process on loopback. To use another port, set `PORT` in the shell when starting PM2, for example `PORT=3100 pm2 start ecosystem.config.js`.

Point the domain at your server and configure an HTTPS reverse proxy. For example, with Caddy installed, put the following in the Caddyfile using your domain and reload Caddy.

```caddyfile
menu.example.com {
    reverse_proxy 127.0.0.1:3000
}
```

Verify `/menu`, `/admin/login` and the QR code destination on the public domain.

## Updates

Back up MySQL and uploads first. For a simple in-place update, schedule downtime while replacing the build.

```sh
pm2 stop qr-menu
git pull --ff-only
npm ci --include=dev
npm run build
npm run db:migrate
pm2 restart ecosystem.config.js --update-env
pm2 save
```

Check `pm2 logs qr-menu` if startup fails. Keep the existing secrets and use the same port for each deployment.
