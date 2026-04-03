# ===========================================================================
# Shared build stages (used by both targets)
# ===========================================================================

FROM node:24-alpine AS common-deps

WORKDIR /app

COPY ./package.json ./yarn.lock ./.yarnrc.yml ./tsconfig.base.json ./nx.json /app/
COPY ./.yarn/releases /app/.yarn/releases
COPY ./.yarn/patches /app/.yarn/patches

COPY ./packages/mybotia-emails/package.json /app/packages/mybotia-emails/
COPY ./packages/mybotia-server/package.json /app/packages/mybotia-server/
COPY ./packages/mybotia-server/patches /app/packages/mybotia-server/patches
COPY ./packages/mybotia-ui/package.json /app/packages/mybotia-ui/
COPY ./packages/mybotia-shared/package.json /app/packages/mybotia-shared/
COPY ./packages/mybotia-front/package.json /app/packages/mybotia-front/
COPY ./packages/mybotia-front-component-renderer/package.json /app/packages/mybotia-front-component-renderer/
COPY ./packages/mybotia-sdk/package.json /app/packages/mybotia-sdk/
COPY ./packages/mybotia-client-sdk/package.json /app/packages/mybotia-client-sdk/

RUN yarn && yarn cache clean && npx nx reset


FROM common-deps AS mybotia-server-build

COPY ./packages/mybotia-emails /app/packages/mybotia-emails
COPY ./packages/mybotia-shared /app/packages/mybotia-shared
COPY ./packages/mybotia-ui /app/packages/mybotia-ui
COPY ./packages/mybotia-sdk /app/packages/mybotia-sdk
COPY ./packages/mybotia-client-sdk /app/packages/mybotia-client-sdk
COPY ./packages/mybotia-server /app/packages/mybotia-server

RUN npx nx run mybotia-server:lingui:extract && \
    npx nx run mybotia-server:lingui:compile && \
    npx nx run mybotia-emails:lingui:extract && \
    npx nx run mybotia-emails:lingui:compile

RUN npx nx run mybotia-server:build

# Clean server build output (type declarations and compiled tests are not needed at runtime;
# source maps are kept because mybotia-infra extracts them from the image for Sentry uploads)
RUN find /app/packages/mybotia-server/dist -name '*.d.ts' -delete \
 && rm -rf /app/packages/mybotia-server/dist/packages/mybotia-server/test

RUN yarn workspaces focus --production mybotia-emails mybotia-shared mybotia-sdk mybotia-client-sdk mybotia-server


FROM common-deps AS mybotia-front-build

ARG REACT_APP_SERVER_BASE_URL

COPY ./packages/mybotia-front /app/packages/mybotia-front
COPY ./packages/mybotia-front-component-renderer /app/packages/mybotia-front-component-renderer
COPY ./packages/mybotia-ui /app/packages/mybotia-ui
COPY ./packages/mybotia-shared /app/packages/mybotia-shared
COPY ./packages/mybotia-sdk /app/packages/mybotia-sdk
COPY ./packages/mybotia-client-sdk /app/packages/mybotia-client-sdk
RUN npx nx run mybotia-front:lingui:extract && \
    npx nx run mybotia-front:lingui:compile
# To skip the memory-intensive frontend build, pre-build on the host:
#   npx nx build mybotia-front
# The check below will use packages/mybotia-front/build/ if it already exists.
RUN if [ -d /app/packages/mybotia-front/build ]; then \
      echo "Using pre-built frontend from host"; \
    else \
      NODE_OPTIONS="--max-old-space-size=8192" npx nx build mybotia-front; \
    fi


# ===========================================================================
# Target: mybotia (production)
#   docker build --target mybotia -f packages/mybotia-docker/mybotia/Dockerfile .
# ===========================================================================

FROM node:24-alpine AS mybotia

RUN apk add --no-cache curl jq postgresql-client

COPY ./packages/mybotia-docker/mybotia/entrypoint.sh /app/entrypoint.sh
RUN chmod +x /app/entrypoint.sh
WORKDIR /app/packages/mybotia-server

ARG REACT_APP_SERVER_BASE_URL
ENV REACT_APP_SERVER_BASE_URL=$REACT_APP_SERVER_BASE_URL

ARG APP_VERSION
ENV APP_VERSION=$APP_VERSION

# Workspace root config
COPY --chown=1000 --from=mybotia-server-build /app/package.json /app/yarn.lock /app/.yarnrc.yml /app/
COPY --chown=1000 --from=mybotia-server-build /app/tsconfig.base.json /app/nx.json /app/
COPY --chown=1000 --from=mybotia-server-build /app/.yarn /app/.yarn
COPY --chown=1000 --from=mybotia-server-build /app/node_modules /app/node_modules

# Server package (compiled dist + package.json only, no src/)
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-server/package.json /app/packages/mybotia-server/
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-server/dist /app/packages/mybotia-server/dist
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-server/patches /app/packages/mybotia-server/patches

# Workspace packages (dist + package.json; node_modules symlinks resolve to these)
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-shared/package.json /app/packages/mybotia-shared/
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-shared/dist /app/packages/mybotia-shared/dist
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-emails/package.json /app/packages/mybotia-emails/
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-emails/dist /app/packages/mybotia-emails/dist
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-sdk/package.json /app/packages/mybotia-sdk/
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-client-sdk/package.json /app/packages/mybotia-client-sdk/
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-client-sdk/dist /app/packages/mybotia-client-sdk/dist
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-ui/package.json /app/packages/mybotia-ui/
COPY --chown=1000 --from=mybotia-server-build /app/packages/mybotia-front/package.json /app/packages/mybotia-front/

# Frontend static build
COPY --chown=1000 --from=mybotia-front-build /app/packages/mybotia-front/build /app/packages/mybotia-server/dist/front

LABEL org.opencontainers.image.source=https://github.com/eddigit/mybotia-crm
LABEL org.opencontainers.image.description="Production MyBotIA image with backend and frontend."

RUN mkdir -p /app/.local-storage /app/packages/mybotia-server/.local-storage && \
    chown 1000:1000 /app/.local-storage /app/packages/mybotia-server/.local-storage

USER 1000

CMD ["node", "dist/main"]
ENTRYPOINT ["/app/entrypoint.sh"]


# ===========================================================================
# Target: mybotia-app-dev (all-in-one with Postgres + Redis)
#   docker build --target mybotia-app-dev -f packages/mybotia-docker/mybotia/Dockerfile .
# ===========================================================================

FROM alpine:3.20 AS s6-fetch
ARG S6_OVERLAY_VERSION=3.2.0.2
ARG TARGETARCH
RUN if [ "$TARGETARCH" = "arm64" ]; then echo "aarch64" > /tmp/s6arch; \
    else echo "x86_64" > /tmp/s6arch; fi
RUN S6_ARCH=$(cat /tmp/s6arch) && \
    wget -O /tmp/s6-overlay-noarch.tar.xz \
      "https://github.com/just-containers/s6-overlay/releases/download/v${S6_OVERLAY_VERSION}/s6-overlay-noarch.tar.xz" && \
    wget -O /tmp/s6-overlay-noarch.tar.xz.sha256 \
      "https://github.com/just-containers/s6-overlay/releases/download/v${S6_OVERLAY_VERSION}/s6-overlay-noarch.tar.xz.sha256" && \
    wget -O /tmp/s6-overlay-arch.tar.xz \
      "https://github.com/just-containers/s6-overlay/releases/download/v${S6_OVERLAY_VERSION}/s6-overlay-${S6_ARCH}.tar.xz" && \
    wget -O /tmp/s6-overlay-arch.tar.xz.sha256 \
      "https://github.com/just-containers/s6-overlay/releases/download/v${S6_OVERLAY_VERSION}/s6-overlay-${S6_ARCH}.tar.xz.sha256" && \
    cd /tmp && \
    NOARCH_SUM=$(awk '{print $1}' s6-overlay-noarch.tar.xz.sha256) && \
    ARCH_SUM=$(awk '{print $1}' s6-overlay-arch.tar.xz.sha256) && \
    echo "$NOARCH_SUM  s6-overlay-noarch.tar.xz" | sha256sum -c - && \
    echo "$ARCH_SUM  s6-overlay-arch.tar.xz" | sha256sum -c -

FROM node:24-alpine AS mybotia-app-dev

# s6-overlay
COPY --from=s6-fetch /tmp/s6-overlay-noarch.tar.xz /tmp/
COPY --from=s6-fetch /tmp/s6-overlay-arch.tar.xz /tmp/
RUN tar -C / -Jxpf /tmp/s6-overlay-noarch.tar.xz \
 && tar -C / -Jxpf /tmp/s6-overlay-arch.tar.xz \
 && rm /tmp/s6-overlay-*.tar.xz

RUN apk add --no-cache \
    postgresql16 postgresql16-contrib \
    redis \
    curl jq su-exec

# Workspace root config
COPY --from=mybotia-server-build /app/package.json /app/yarn.lock /app/.yarnrc.yml /app/
COPY --from=mybotia-server-build /app/tsconfig.base.json /app/nx.json /app/
COPY --from=mybotia-server-build /app/.yarn /app/.yarn
COPY --from=mybotia-server-build /app/node_modules /app/node_modules

# Server package (compiled dist + package.json only, no src/)
COPY --from=mybotia-server-build /app/packages/mybotia-server/package.json /app/packages/mybotia-server/
COPY --from=mybotia-server-build /app/packages/mybotia-server/dist /app/packages/mybotia-server/dist
COPY --from=mybotia-server-build /app/packages/mybotia-server/patches /app/packages/mybotia-server/patches

# Workspace packages (dist + package.json; node_modules symlinks resolve to these)
COPY --from=mybotia-server-build /app/packages/mybotia-shared/package.json /app/packages/mybotia-shared/
COPY --from=mybotia-server-build /app/packages/mybotia-shared/dist /app/packages/mybotia-shared/dist
COPY --from=mybotia-server-build /app/packages/mybotia-emails/package.json /app/packages/mybotia-emails/
COPY --from=mybotia-server-build /app/packages/mybotia-emails/dist /app/packages/mybotia-emails/dist
COPY --from=mybotia-server-build /app/packages/mybotia-sdk/package.json /app/packages/mybotia-sdk/
COPY --from=mybotia-server-build /app/packages/mybotia-client-sdk/package.json /app/packages/mybotia-client-sdk/
COPY --from=mybotia-server-build /app/packages/mybotia-client-sdk/dist /app/packages/mybotia-client-sdk/dist
COPY --from=mybotia-server-build /app/packages/mybotia-ui/package.json /app/packages/mybotia-ui/
COPY --from=mybotia-server-build /app/packages/mybotia-front/package.json /app/packages/mybotia-front/

# Frontend static build
COPY --from=mybotia-front-build /app/packages/mybotia-front/build /app/packages/mybotia-server/dist/front

# Source maps are not needed in the dev image (no Sentry)
RUN find /app/packages/mybotia-server/dist -name '*.js.map' -delete

# s6 service definitions
COPY packages/mybotia-docker/mybotia-app-dev/rootfs/ /

RUN mkdir -p /data/postgres /data/redis /app/packages/mybotia-server/.local-storage \
 && chown -R postgres:postgres /data/postgres \
 && chown 1000:1000 /data/redis /app/packages/mybotia-server/.local-storage

ARG REACT_APP_SERVER_BASE_URL
ARG APP_VERSION=0.0.0

ENV S6_KEEP_ENV=1
ENV PG_DATABASE_URL=postgres://mybotia:mybotia@localhost:5432/default \
    SERVER_URL=http://localhost:2020 \
    REDIS_URL=redis://localhost:6379 \
    STORAGE_TYPE=local \
    APP_SECRET=mybotia-app-dev-secret-not-for-production \
    REACT_APP_SERVER_BASE_URL=$REACT_APP_SERVER_BASE_URL \
    APP_VERSION=$APP_VERSION \
    NODE_ENV=development \
    NODE_PORT=2020 \
    DISABLE_DB_MIGRATIONS=true \
    DISABLE_CRON_JOBS_REGISTRATION=true \
    IS_BILLING_ENABLED=false \
    SIGN_IN_PREFILLED=true

EXPOSE 2020
VOLUME ["/data/postgres", "/app/packages/mybotia-server/.local-storage"]

LABEL org.opencontainers.image.source=https://github.com/eddigit/mybotia-crm
LABEL org.opencontainers.image.description="All-in-one MyBotIA image for local development and SDK usage. Includes PostgreSQL, Redis, server, and worker."

ENTRYPOINT ["/init"]
