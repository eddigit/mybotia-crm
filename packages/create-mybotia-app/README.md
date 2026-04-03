<div align="center">
  <a href="https://mybotia.com">
    <picture>
      <img alt="MyBotIA logo" src="https://raw.githubusercontent.com/eddigit/mybotia-crm/2f25922f4cd5bd61e1427c57c4f8ea224e1d552c/packages/mybotia-website/public/images/core/logo.svg" height="128">
    </picture>
  </a>
  <h1>Create MyBotIA App</h1>

<a href="https://www.npmjs.com/package/create-mybotia-app"><img alt="NPM version" src="https://img.shields.io/npm/v/create-mybotia-app.svg?style=for-the-badge&labelColor=000000"></a>
<a href="https://github.com/eddigit/mybotia-crm/blob/main/LICENSE"><img alt="License" src="https://img.shields.io/npm/l/next.svg?style=for-the-badge&labelColor=000000"></a>
<a href="https://discord.gg/cx5n4Jzs57"><img alt="Join the community on Discord" src="https://img.shields.io/badge/Join%20the%20community-blueviolet.svg?style=for-the-badge&logo=MyBotIA&labelColor=000000&logoWidth=20"></a>

</div>

The official scaffolding CLI for building apps on top of [MyBotIA CRM](https://mybotia.com). Sets up a ready-to-run project with [mybotia-sdk](https://www.npmjs.com/package/mybotia-sdk).

## Quick start

```bash
npx create-mybotia-app@latest my-mybotia-app
cd my-mybotia-app
yarn mybotia dev
```

The scaffolder will:

1. Create a new project with TypeScript, linting, and a preconfigured `mybotia` CLI
2. Optionally start a local MyBotIA server (Docker)
3. Open the browser for OAuth authentication
4. Scaffold example entities and an integration test

## Scaffolding modes

| Flag           | Behavior                                                                                                       |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| `--minimal`    | **(default)** Creates only core files (`application-config.ts`, `default-role.ts`, pre/post-install functions) |
| `--exhaustive` | Creates all example entities                                                                                   |

Other flags:

- `--name <name>` — set the app name (skips the prompt)
- `--display-name <displayName>` — set the display name (skips the prompt)
- `--description <description>` — set the description (skips the prompt)
- `--skip-local-instance` — skip the local server setup prompt

## Documentation

Full documentation is available at **[docs.mybotia.com/developers/extend/apps](https://docs.mybotia.com/developers/extend/apps/getting-started)**:

- [Getting Started](https://docs.mybotia.com/developers/extend/apps/getting-started) — step-by-step setup, project structure, server management, CI
- [Building Apps](https://docs.mybotia.com/developers/extend/apps/building) — entity definitions, API clients, testing
- [Publishing](https://docs.mybotia.com/developers/extend/apps/publishing) — deploy, npm publish, marketplace

## Troubleshooting

- Server not starting: check Docker is running (`docker info`), then try `yarn mybotia server logs`.
- Auth not working: make sure you are logged in to MyBotIA in the browser, then run `yarn mybotia remote add`.
- Types not generated: ensure `yarn mybotia dev` is running — it auto-generates the typed client.

## Contributing

- See our [GitHub](https://github.com/eddigit/mybotia-crm)
- Join our [Discord](https://discord.gg/cx5n4Jzs57)
