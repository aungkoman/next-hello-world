# Deploy the QR menu

For a server running Node.js directly with an external database, use [PM2 and external MySQL](PM2.md).

These instructions use a single Linux server, Bash, Docker Engine and Docker Compose v2 with `--wait` support. Run commands from the checkout. Compose binds the web server and MySQL to the host loopback interface. A reverse proxy on the host can publish the menu over HTTPS.

## Configure a fresh installation

1. Run `cp .env.example .env` and `chmod 600 .env`. Keep this file out of version control.
2. Generate **three different** values with `openssl rand -hex 32` for `MYSQL_ROOT_PASSWORD`, `MYSQL_PASSWORD` and `AUTH_SECRET`. Use URL-safe database passwords. Compose builds the web container's database URL from `MYSQL_PASSWORD`. The separate `DATABASE_URL` is for host-side commands only.
3. Set `AUTH_URL` to the permanent public origin, such as `https://menu.example.com`. Omit the path and trailing slash. A localhost address only works on the server itself. The printed QR code relies on this origin continuing to serve `/menu`.
4. Choose image storage below. Leave `ADMIN_EMAIL` and `ADMIN_PASSWORD` blank in the server's file. The initial seed command reads them from your shell.

### Image storage

- **One host** — Leave all four `R2_*` values blank. The named `uploads` volume keeps uploaded files in `/app/uploads` across container replacements.
- **Cloudflare R2** — Use a private bucket with credentials scoped to object reads and writes on that bucket. Set `R2_ENDPOINT` to the S3 API endpoint, typically `https://<account-id>.r2.cloudflarestorage.com`. Set `R2_BUCKET`, `R2_ACCESS_KEY_ID` and `R2_SECRET_ACCESS_KEY`. Keep public bucket access disabled. The app serves the photos through its own origin. Uploaded menu photos are meant for public viewing.

Switching backends does not move existing photos. Copy them with the same object keys and verify existing URLs before retiring the old storage.

## First start

```bash
docker compose config --quiet
docker compose build web
docker compose up -d --wait db
docker compose run --rm --no-deps web npm run db:migrate
```

Create the first administrator with a unique password of 12 or more characters and at most 72 UTF-8 bytes. Store it in a password manager. The subshell keeps these values out of the running web service and your shell history.

```bash
(
  read -rp 'Administrator email: ' ADMIN_EMAIL
  read -rsp 'Administrator password: ' ADMIN_PASSWORD
  echo
  export ADMIN_EMAIL ADMIN_PASSWORD
  docker compose run --rm --no-deps -e ADMIN_EMAIL -e ADMIN_PASSWORD web npm run db:seed
)
```

For a disposable demo database, append `-- --demo` to the seed command above to include products, prices and [photos from the supplied menu](PHOTOS.md). Production menus should use restaurant-approved data.

```bash
docker compose up -d web
docker compose ps
docker compose logs --tail 50 web
```

## Publish and verify

- Point DNS to the server. Terminate TLS at a reverse proxy and forward only requests for the configured host to `127.0.0.1:3000`. Preserve the public `Host` and overwrite `X-Forwarded-Host` and `X-Forwarded-Proto` with trusted values. Allow 7 MiB request bodies and apply per-IP limits to login attempts. Keep port 3306 private.
- Disable shared caching of HTML, admin pages and authentication responses. Static assets can use their own cache headers.
- Sign in at `/admin/login`. Confirm that a private browser window cannot access staff pages. Verify a draft stays hidden, publish an item, check its image, language, pricing and sold-out state at `/menu`, then remove test data.
- Download the QR code from `/admin/qr-codes`. Scan a printed proof on a phone using mobile data. Verify the HTTPS address, the restaurant name and the live menu before ordering a batch of prints.

## Backups and recovery

Schedule daily backups and take a fresh one before migrations. Pause admin edits during the snapshot. The following commands back up the database and local uploads. For R2, replace the tar command with a snapshot of the bucket into a separate backup location, preserving object keys.

```bash
(
  set -euo pipefail
  umask 077
  dest="$HOME/menu-backups/$(date -u +%Y%m%dT%H%M%SZ)"
  mkdir -p "$dest"
  docker compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysqldump -u menu --single-transaction --no-tablespaces --set-gtid-purged=OFF --default-character-set=utf8mb4 menu' | gzip > "$dest/menu.sql.gz"
  gzip -t "$dest/menu.sql.gz"
  docker compose run --rm --no-deps -T web tar -C /app/uploads -czf - . > "$dest/uploads.tar.gz"
  tar -tzf "$dest/uploads.tar.gz" >/dev/null
  echo "Backup saved in $dest"
)
```

Encrypt and copy backups off the server. Record the deployed Git revision and keep an independent, protected copy of the configuration. The database contains staff email addresses and password hashes.

Test restoration on an **isolated server with empty volumes** using the same revision and a staging configuration. Supply the backup directory as `dest`. For R2, restore the objects into an isolated bucket instead of running the tar command.

```bash
docker compose build web
docker compose up -d --wait db
gzip -dc "$dest/menu.sql.gz" | docker compose exec -T db sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysql -u menu --default-character-set=utf8mb4 menu'
docker compose run --rm --no-deps -T web tar -C /app/uploads -xzf - < "$dest/uploads.tar.gz"
docker compose up -d web
```

Check the restored menu, images and administrator login. Avoid `docker compose down -v` on a live system because it deletes the database and upload volumes.

## Updates

After a verified backup, check out the desired revision, run `docker compose build web`, stop the old web service during incompatible migrations, run `docker compose run --rm --no-deps web npm run db:migrate` and restart with `docker compose up -d web`. Repeat the checks above. For an incompatible rollback, restore the matching database and images alongside the previous application revision. MySQL uses initialization passwords only when the data volume is empty. Rotate existing MySQL credentials in MySQL and update the configuration together.
