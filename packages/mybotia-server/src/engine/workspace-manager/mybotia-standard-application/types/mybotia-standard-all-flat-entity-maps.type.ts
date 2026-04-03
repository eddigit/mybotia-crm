import { type AllFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/types/all-flat-entity-maps.type';
import { type MetadataToFlatEntityMapsKey } from 'src/engine/metadata-modules/flat-entity/types/metadata-to-flat-entity-maps-key';
import { type MYBOTIA_STANDARD_ALL_METADATA_NAME } from 'src/engine/workspace-manager/mybotia-standard-application/constants/mybotia-standard-all-metadata-name.constant';

export type MyBotIAStandardAllFlatEntityMaps = Pick<
  AllFlatEntityMaps,
  MetadataToFlatEntityMapsKey<
    (typeof MYBOTIA_STANDARD_ALL_METADATA_NAME)[number]
  >
>;
