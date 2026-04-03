import { type NavigationMenuItem } from '~/generated-metadata/graphql';

import { isDefined } from 'mybotia-shared/utils';

export const filterWorkspaceNavigationMenuItems = (
  items: NavigationMenuItem[],
): NavigationMenuItem[] =>
  items.filter((item) => !isDefined(item.userWorkspaceId));
