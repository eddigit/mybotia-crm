import { Module } from '@nestjs/common';

import { MyBotIAConfigModule } from 'src/engine/core-modules/mybotia-config/mybotia-config.module';

import { ClickHouseService } from './clickHouse.service';

@Module({
  imports: [MyBotIAConfigModule],
  providers: [ClickHouseService],
  exports: [ClickHouseService],
})
export class ClickHouseModule {}
