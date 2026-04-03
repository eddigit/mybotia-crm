import { registerEnumType } from '@nestjs/graphql';

import { NavigationMenuItemType } from 'mybotia-shared/types';

registerEnumType(NavigationMenuItemType, {
  name: 'NavigationMenuItemType',
});

export { NavigationMenuItemType };
