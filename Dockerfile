FROM node:24-bookworm-slim AS base
# Prisma needs OpenSSL. Node runs as the unprivileged account from the base image.
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates openssl \
    && rm -rf /var/lib/apt/lists/* \
    && install -d -o node -g node /app /app/uploads
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
USER node

FROM base AS build
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci
COPY --chown=node:node . .
RUN npm run build && rm -rf .next/cache

FROM base AS web
ENV NODE_ENV=production
# The same image runs one-off Prisma migrations and the TypeScript seed script.
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/package.json /app/tsconfig.json /app/next.config.ts ./
COPY --from=build --chown=node:node /app/prisma ./prisma
COPY --from=build --chown=node:node /app/doc/seeders ./doc/seeders
COPY --from=build --chown=node:node /app/lib ./lib
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next ./.next
EXPOSE 3000
CMD ["node", "node_modules/next/dist/bin/next", "start", "--hostname", "0.0.0.0"]
