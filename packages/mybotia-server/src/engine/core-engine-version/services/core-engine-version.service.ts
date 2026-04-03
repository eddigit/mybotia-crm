import { Injectable } from '@nestjs/common';

import { SemVer } from 'semver';
import { isDefined } from 'mybotia-shared/utils';

import { UPGRADE_COMMAND_SUPPORTED_VERSIONS } from 'src/engine/constants/upgrade-command-supported-versions.constant';
import { MyBotIAConfigService } from 'src/engine/core-modules/mybotia-config/mybotia-config.service';
import { getPreviousVersion } from 'src/utils/version/get-previous-version';

@Injectable()
export class CoreEngineVersionService {
  constructor(private readonly mybotiaConfigService: MyBotIAConfigService) {}

  getCurrentVersion(): SemVer {
    const appVersion = this.mybotiaConfigService.get('APP_VERSION');

    if (!isDefined(appVersion)) {
      throw new Error(
        'APP_VERSION is not defined, please double check your env variables',
      );
    }

    try {
      return new SemVer(appVersion);
    } catch {
      throw new Error(`APP_VERSION is not a valid semver: "${appVersion}"`);
    }
  }

  getPreviousVersion(): SemVer {
    const currentAppVersion = this.getCurrentVersion();
    const currentVersionMajorMinor = `${currentAppVersion.major}.${currentAppVersion.minor}.0`;

    const previousVersion = getPreviousVersion({
      currentVersion: currentVersionMajorMinor,
      versions: [...UPGRADE_COMMAND_SUPPORTED_VERSIONS],
    });

    if (!isDefined(previousVersion)) {
      throw new Error(
        `No previous version found for version ${currentAppVersion}. Available versions: ${UPGRADE_COMMAND_SUPPORTED_VERSIONS.join(', ')}`,
      );
    }

    return previousVersion;
  }
}
