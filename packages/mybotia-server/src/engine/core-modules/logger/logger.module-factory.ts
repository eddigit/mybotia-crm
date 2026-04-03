import {
  LoggerDriverType,
  type LoggerModuleOptions,
} from 'src/engine/core-modules/logger/interfaces';
import { type MyBotIAConfigService } from 'src/engine/core-modules/mybotia-config/mybotia-config.service';

/**
 * Logger Module factory
 * @returns LoggerModuleOptions
 * @param mybotiaConfigService
 */
export const loggerModuleFactory = async (
  mybotiaConfigService: MyBotIAConfigService,
): Promise<LoggerModuleOptions> => {
  const driverType = mybotiaConfigService.get('LOGGER_DRIVER');
  const logLevels = mybotiaConfigService.get('LOG_LEVELS');

  switch (driverType) {
    case LoggerDriverType.CONSOLE: {
      return {
        type: LoggerDriverType.CONSOLE,
        logLevels: logLevels,
      };
    }
    default:
      throw new Error(
        `Invalid logger driver type (${driverType}), check your .env file`,
      );
  }
};
