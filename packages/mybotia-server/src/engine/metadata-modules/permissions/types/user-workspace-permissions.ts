import { type ObjectsPermissions } from 'mybotia-shared/types';
import { type PermissionFlagType } from 'mybotia-shared/constants';

export type UserWorkspacePermissions = {
  permissionFlags: Record<PermissionFlagType, boolean>;
  objectsPermissions: ObjectsPermissions;
};
