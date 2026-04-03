import { z } from 'zod';

import { CurrencyCode } from 'mybotia-shared/constants';

export const currencyCodeSchema = z.enum(CurrencyCode);
