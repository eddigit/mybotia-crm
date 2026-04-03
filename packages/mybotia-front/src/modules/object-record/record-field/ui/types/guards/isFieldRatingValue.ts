import { RATING_VALUES } from 'mybotia-shared/constants';
import { type FieldRatingValue } from 'mybotia-shared/types';

export const isFieldRatingValue = (
  fieldValue: unknown,
): fieldValue is FieldRatingValue =>
  RATING_VALUES.includes(fieldValue as NonNullable<FieldRatingValue>);
