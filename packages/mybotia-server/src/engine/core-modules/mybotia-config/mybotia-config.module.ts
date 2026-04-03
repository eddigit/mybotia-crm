import { type DynamicModule, Global, Module } from '@nestjs/common';

import { ConfigVariables } from 'src/engine/core-modules/mybotia-config/config-variables';
import { CONFIG_VARIABLES_INSTANCE_TOKEN } from 'src/engine/core-modules/mybotia-config/constants/config-variables-instance-tokens.constants';
import { DatabaseConfigModule } from 'src/engine/core-modules/mybotia-config/drivers/database-config.module';
import { ConfigurableModuleClass } from 'src/engine/core-modules/mybotia-config/mybotia-config.module-definition';
import { MyBotIAConfigService } from 'src/engine/core-modules/mybotia-config/mybotia-config.service';

@Global()
@Module({})
export class MyBotIAConfigModule extends ConfigurableModuleClass {
  static forRoot(): DynamicModule {
    const isConfigVariablesInDbEnabled =
      process.env.IS_CONFIG_VARIABLES_IN_DB_ENABLED !== 'false';

    const imports = isConfigVariablesInDbEnabled
      ? [DatabaseConfigModule.forRoot()]
      : [];

    return {
      module: MyBotIAConfigModule,
      imports,
      providers: [
        MyBotIAConfigService,
        {
          provide: CONFIG_VARIABLES_INSTANCE_TOKEN,
          useValue: new ConfigVariables(),
        },
      ],
      exports: [MyBotIAConfigService],
    };
  }
}
