import { registerEnumType } from '@nestjs/graphql';

import { EventLogTable } from 'mybotia-shared/types';

export const registerEventLogTableEnum = () => {
  registerEnumType(EventLogTable, {
    name: 'EventLogTable',
  });
};

export { EventLogTable };
