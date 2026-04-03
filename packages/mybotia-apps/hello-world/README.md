This is a [MyBotIA](https://mybotia.com) application project bootstrapped with [`create-mybotia-app`](https://www.npmjs.com/package/create-mybotia-app).

## Getting Started

First, authenticate to your workspace:

```bash
yarn mybotia remote add --api-url http://localhost:2020 --as local
```

Then, start development mode to sync your app and watch for changes:

```bash
yarn mybotia dev
```

Open your MyBotIA instance and go to `/settings/applications` section to see the result.

## Available Commands

Run `yarn mybotia help` to list all available commands. Common commands:

```bash
# Remotes & Authentication
yarn mybotia remote add --api-url http://localhost:2020 --as local     # Authenticate with MyBotIA
yarn mybotia remote status         # Check auth status
yarn mybotia remote switch         # Switch default remote
yarn mybotia remote list           # List all configured remotes
yarn mybotia remote remove <name>  # Remove a remote

# Application
yarn mybotia dev        # Start dev mode (watch, build, sync, and auto-generate typed client)
yarn mybotia add     # Add a new entity (object, field, function, front-component, role, view, navigation-menu-item)
yarn mybotia logs  # Stream function logs
yarn mybotia exec  # Execute a function with JSON payload
yarn mybotia uninstall  # Uninstall app from workspace
```

## Integration Tests

If your project includes the example integration test (`src/__tests__/app-install.integration-test.ts`), you can run it with:

```bash
# Make sure a MyBotIA server is running at http://localhost:3000
yarn test
```

The test builds and installs the app, then verifies it appears in the applications list. Test configuration (API URL and API key) is defined in `vitest.config.ts`.

## LLMs instructions

Main docs and pitfalls are available in LLMS.md file.

## Learn More

To learn more about MyBotIA applications, take a look at the following resources:

- [mybotia-sdk](https://www.npmjs.com/package/mybotia-sdk) - learn about `mybotia-sdk` tool.
- [MyBotIA doc](https://docs.mybotia.com/) - MyBotIA's documentation.
- Join our [Discord](https://discord.gg/cx5n4Jzs57)

You can check out [the MyBotIA GitHub repository](https://github.com/eddigit/mybotia-crm) - your feedback and contributions are welcome!
