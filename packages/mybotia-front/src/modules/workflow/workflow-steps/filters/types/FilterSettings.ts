import { type StepFilter, type StepFilterGroup } from 'mybotia-shared/types';

export type FilterSettings = {
  stepFilterGroups?: StepFilterGroup[];
  stepFilters?: StepFilter[];
};
