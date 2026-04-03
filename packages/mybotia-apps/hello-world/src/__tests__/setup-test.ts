import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { beforeAll } from 'vitest';

const MYBOTIA_API_URL = process.env.MYBOTIA_API_URL ?? 'http://localhost:3000';
const TEST_CONFIG_DIR = path.join(os.tmpdir(), '.mybotia-sdk-test');

const assertServerIsReachable = async () => {
  let response: Response;

  try {
    response = await fetch(`${MYBOTIA_API_URL}/healthz`);
  } catch {
    throw new Error(
      `MyBotIA server is not reachable at ${MYBOTIA_API_URL}. ` +
        'Make sure the server is running before executing integration tests.',
    );
  }

  if (!response.ok) {
    throw new Error(`Server at ${MYBOTIA_API_URL} returned ${response.status}`);
  }
};

beforeAll(async () => {
  await assertServerIsReachable();

  fs.mkdirSync(TEST_CONFIG_DIR, { recursive: true });

  const configFile = {
    remotes: {
      local: {
        apiUrl: process.env.MYBOTIA_API_URL,
        apiKey: process.env.MYBOTIA_API_KEY,
      },
    },
    defaultRemote: 'local',
  };

  fs.writeFileSync(
    path.join(TEST_CONFIG_DIR, 'config.json'),
    JSON.stringify(configFile, null, 2),
  );
});
