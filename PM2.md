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

## GitHub Actions

The [workflow](.github/workflows/ci-cd.yml) checks pull requests to `main`, pushes to `main` and manual runs. It builds and runs Playwright against a temporary MySQL database on the GitHub runner. Only the test database receives the demo seed.

For automated deployments, use the following setup in place of the manual installation and update commands. The Linux deployment account needs Node.js 24, npm, PM2, Bash, tar and curl available in a noninteractive SSH session. Use a dedicated SSH key and install its public key in that account's `authorized_keys`.

```sh
umask 077
mkdir -p ~/qr-menu/shared/uploads
touch ~/qr-menu/shared/.env
chmod 600 ~/qr-menu/shared/.env
```

Configure that file with the production values above. Keep the external MySQL credentials on the server. If moving an existing installation, copy its uploads and configuration into `shared` first. Back up the database and reserve port 3000 and the PM2 name `qr-menu` for this service.

In GitHub **Settings → Environments**, create `production`, restrict it to `main` and add these values.

| Type | Name | Value |
| --- | --- | --- |
| Variable | `SSH_HOST` | Server hostname or IPv4 address |
| Variable | `SSH_USER` | Deployment account |
| Variable | `SSH_PORT` | Optional, defaults to 22 |
| Secret | `SSH_PRIVATE_KEY` | Dedicated private key including header and footer |
| Secret | `SSH_KNOWN_HOSTS` | Verified OpenSSH known_hosts line for the host, using `[host]:port` for a custom port |

Verify the host key through the server console. Under **Settings → Secrets and variables → Actions → Variables**, set the **repository variable** `DEPLOY_ENABLED` to `true`. Run **Menu CI and deployment** on `main` from the Actions tab for the first deployment. Further pushes to `main` deploy after checks pass. Set the variable to `false` to pause deployment.

For a fresh database, temporarily add the admin values to the shared file, then run `cd ~/qr-menu/current && npm run db:seed -- --demo` once after the first deployment. Remove the bootstrap values, run `pm2 restart qr-menu`, configure `pm2 startup` and set up HTTPS as above.

The server builds each revision under `~/qr-menu/releases` before applying migrations and switching PM2. A failed menu check triggers an attempt to restart the previous successful release. Migrations stay applied, so keep schema changes backward compatible. Periodically remove obsolete release directories, retaining the current and previous working versions.

## Manual updates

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
