import { type ObjectRecord as SharedObjectRecord } from 'mybotia-shared/types';

export type BaseObjectRecord = SharedObjectRecord & {
  __typename: string;
};
