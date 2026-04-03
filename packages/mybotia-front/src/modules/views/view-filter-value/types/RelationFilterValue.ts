import { type jsonRelationFilterValueSchema } from 'mybotia-shared/utils';
import { type z } from 'zod';

export type RelationFilterValue = z.infer<typeof jsonRelationFilterValueSchema>;
