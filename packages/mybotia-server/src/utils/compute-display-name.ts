import { isDefined } from 'mybotia-shared/utils';
import { type FullNameMetadata } from 'mybotia-shared/types';

export const computeDisplayName = (
  name: FullNameMetadata | null | undefined,
) => {
  if (!name) {
    return '';
  }

  return Object.values(name).filter(isDefined).join(' ');
};
