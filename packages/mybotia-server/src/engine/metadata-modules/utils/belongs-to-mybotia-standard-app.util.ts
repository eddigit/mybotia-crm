import { MYBOTIA_STANDARD_APPLICATION } from 'src/engine/workspace-manager/mybotia-standard-application/constants/mybotia-standard-applications';
import { type UniversalSyncableFlatEntity } from 'src/engine/workspace-manager/workspace-migration/universal-flat-entity/types/universal-flat-entity-from.type';

export const belongsToMyBotIAStandardApp = <
  T extends UniversalSyncableFlatEntity,
>({
  applicationUniversalIdentifier,
}: T) =>
  applicationUniversalIdentifier ===
  MYBOTIA_STANDARD_APPLICATION.universalIdentifier;
