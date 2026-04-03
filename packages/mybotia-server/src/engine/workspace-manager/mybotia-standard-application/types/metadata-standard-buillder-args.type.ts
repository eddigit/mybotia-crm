import { type AllMetadataName } from 'mybotia-shared/metadata';

import { type MetadataValidationRelatedUniversalFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/types/metadata-related-types.type';
import { type StandardObjectMetadataRelatedEntityIds } from 'src/engine/workspace-manager/mybotia-standard-application/utils/get-standard-object-metadata-related-entity-ids.util';
import { type ComputeMyBotIAStandardApplicationAllFlatEntityMapsArgs } from 'src/engine/workspace-manager/mybotia-standard-application/utils/mybotia-standard-application-all-flat-entity-maps.constant';

export type StandardBuilderArgs<T extends AllMetadataName> = {
  standardObjectMetadataRelatedEntityIds: StandardObjectMetadataRelatedEntityIds;
  dependencyFlatEntityMaps: MetadataValidationRelatedUniversalFlatEntityMaps<T>;
} & ComputeMyBotIAStandardApplicationAllFlatEntityMapsArgs;
