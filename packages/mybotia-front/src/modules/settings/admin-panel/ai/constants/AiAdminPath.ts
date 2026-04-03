import { SettingsPath } from 'mybotia-shared/types';
import { getSettingsPath } from 'mybotia-shared/utils';

export const AI_ADMIN_PATH = getSettingsPath(
  SettingsPath.AdminPanel,
  undefined,
  undefined,
  'ai',
);
