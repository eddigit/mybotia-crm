import { Module } from '@nestjs/common';

import { MyBotIAORMModule } from 'src/engine/mybotia-orm/mybotia-orm.module';
import { FavoriteFolderDeletionListener } from 'src/modules/favorite-folder/listeners/favorite-folder.listener';

@Module({
  imports: [MyBotIAORMModule],
  providers: [FavoriteFolderDeletionListener],
})
export class FavoriteFolderModule {}
