import { type ObjectRecord } from 'mybotia-shared/types';

export type PartialObjectRecordWithId = Partial<ObjectRecord> & { id: string };
