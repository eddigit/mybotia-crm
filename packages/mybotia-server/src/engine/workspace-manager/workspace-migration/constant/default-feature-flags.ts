import { FeatureFlagKey } from 'mybotia-shared/types';

export const DEFAULT_FEATURE_FLAGS = [
  FeatureFlagKey.IS_CONNECTED_ACCOUNT_MIGRATED,
  FeatureFlagKey.IS_DATASOURCE_MIGRATED,
] as const satisfies FeatureFlagKey[];
