import { Module } from '@nestjs/common';

import { ApplicationModule } from 'src/engine/core-modules/application/application.module';
import { MyBotIAConfigModule } from 'src/engine/core-modules/mybotia-config/mybotia-config.module';
import { WorkspaceManyOrAllFlatEntityMapsCacheModule } from 'src/engine/metadata-modules/flat-entity/services/workspace-many-or-all-flat-entity-maps-cache.module';
import { GlobalWorkspaceDataSourceModule } from 'src/engine/mybotia-orm/global-workspace-datasource/global-workspace-datasource.module';
import { WorkspaceCacheModule } from 'src/engine/workspace-cache/workspace-cache.module';
import { WorkspaceMigrationModule } from 'src/engine/workspace-manager/workspace-migration/workspace-migration.module';

import { MyBotIAStandardApplicationService } from './services/mybotia-standard-application.service';

@Module({
  providers: [MyBotIAStandardApplicationService],
  imports: [
    ApplicationModule,
    MyBotIAConfigModule,
    WorkspaceCacheModule,
    WorkspaceMigrationModule,
    GlobalWorkspaceDataSourceModule,
    WorkspaceManyOrAllFlatEntityMapsCacheModule,
  ],
  exports: [MyBotIAStandardApplicationService],
})
export class MyBotIAStandardApplicationModule {}
