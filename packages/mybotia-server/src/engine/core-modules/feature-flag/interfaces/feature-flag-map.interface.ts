import { type FeatureFlagKey } from 'mybotia-shared/types';

export type FeatureFlagMap = Record<`${FeatureFlagKey}`, boolean>;
