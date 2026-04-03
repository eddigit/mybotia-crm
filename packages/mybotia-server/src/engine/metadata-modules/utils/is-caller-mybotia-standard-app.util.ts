import { MYBOTIA_STANDARD_APPLICATION } from 'src/engine/workspace-manager/mybotia-standard-application/constants/mybotia-standard-applications';
import { type WorkspaceMigrationBuilderOptions } from 'src/engine/workspace-manager/workspace-migration/workspace-migration-builder/types/workspace-migration-builder-options.type';

export const isCallerMyBotIAStandardApp = (
  buildOptions: WorkspaceMigrationBuilderOptions,
) =>
  buildOptions.applicationUniversalIdentifier ===
  MYBOTIA_STANDARD_APPLICATION.universalIdentifier;
