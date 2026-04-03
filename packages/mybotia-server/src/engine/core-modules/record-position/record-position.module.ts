import { Module } from '@nestjs/common';

import { MyBotIAORMModule } from 'src/engine/mybotia-orm/mybotia-orm.module';

import { RecordPositionService } from './services/record-position.service';

@Module({
  imports: [MyBotIAORMModule],
  providers: [RecordPositionService],
  exports: [RecordPositionService],
})
export class RecordPositionModule {}
