import { type ApplicationManifest } from 'mybotia-shared/application';

export type ApplicationConfig = Omit<
  ApplicationManifest,
  | 'packageJsonChecksum'
  | 'yarnLockChecksum'
  | 'postInstallLogicFunctionUniversalIdentifier'
  | 'preInstallLogicFunctionUniversalIdentifier'
>;
