import { isDefined } from 'mybotia-shared/utils';

import { UserInputError } from 'src/engine/core-modules/graphql/utils/graphql-errors.util';
import {
  type MyBotIAORMException,
  MyBotIAORMExceptionCode,
} from 'src/engine/mybotia-orm/exceptions/mybotia-orm.exception';

interface DuplicateKeyErrorWithMetadata extends MyBotIAORMException {
  conflictingRecordId?: string;
  conflictingObjectNameSingular?: string;
}

export const mybotiaORMGraphqlApiExceptionHandler = (
  error: MyBotIAORMException,
) => {
  switch (error.code) {
    case MyBotIAORMExceptionCode.DUPLICATE_ENTRY_DETECTED: {
      const duplicateKeyError: DuplicateKeyErrorWithMetadata = error;

      const extensions: Record<string, unknown> = {
        userFriendlyMessage: error.userFriendlyMessage,
        ...(isDefined(duplicateKeyError.conflictingRecordId) &&
        isDefined(duplicateKeyError.conflictingObjectNameSingular)
          ? {
              conflictingRecordId: duplicateKeyError.conflictingRecordId,
              conflictingObjectNameSingular:
                duplicateKeyError.conflictingObjectNameSingular,
            }
          : {}),
      };

      throw new UserInputError(error.message, extensions);
    }

    case MyBotIAORMExceptionCode.INVALID_INPUT:
    case MyBotIAORMExceptionCode.CONNECT_RECORD_NOT_FOUND:
    case MyBotIAORMExceptionCode.CONNECT_NOT_ALLOWED:
    case MyBotIAORMExceptionCode.CONNECT_UNIQUE_CONSTRAINT_ERROR:
    case MyBotIAORMExceptionCode.RLS_VALIDATION_FAILED:
    case MyBotIAORMExceptionCode.TOO_MANY_RECORDS_TO_UPDATE:
      throw new UserInputError(error.message, {
        userFriendlyMessage: error.userFriendlyMessage,
      });
    default: {
      throw error;
    }
  }
};
