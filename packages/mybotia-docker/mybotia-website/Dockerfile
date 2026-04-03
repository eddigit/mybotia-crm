FROM node:24-alpine AS mybotia-website-build


WORKDIR /app

COPY ./package.json .
COPY ./yarn.lock .
COPY ./.yarnrc.yml .
COPY ./.yarn/releases /app/.yarn/releases
COPY ./.yarn/patches /app/.yarn/patches
COPY ./packages/mybotia-oxlint-rules /app/packages/mybotia-oxlint-rules
COPY ./packages/mybotia-ui/package.json /app/packages/mybotia-ui/
COPY ./packages/mybotia-shared/package.json /app/packages/mybotia-shared/
COPY ./packages/mybotia-website/package.json /app/packages/mybotia-website/package.json

RUN yarn

ENV KEYSTATIC_GITHUB_CLIENT_ID="<fake build value>"
ENV KEYSTATIC_GITHUB_CLIENT_SECRET="<fake build value>"
ENV KEYSTATIC_SECRET="<fake build value>"
ENV NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG="<fake build value>"

COPY ./packages/mybotia-ui /app/packages/mybotia-ui
COPY ./packages/mybotia-website /app/packages/mybotia-website
RUN npx nx build mybotia-website

FROM node:24-alpine AS mybotia-website

WORKDIR /app/packages/mybotia-website

COPY --from=mybotia-website-build /app /app

WORKDIR /app/packages/mybotia-website

LABEL org.opencontainers.image.source=https://github.com/eddigit/mybotia-crm
LABEL org.opencontainers.image.description="This image provides a consistent and reproducible environment for the website."

RUN chown -R 1000 /app

# Use non root user with uid 1000
USER 1000

CMD ["/bin/sh", "-c", "npx nx start"]
