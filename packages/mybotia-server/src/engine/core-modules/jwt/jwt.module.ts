import { Module } from '@nestjs/common';
import { JwtModule as NestJwtModule } from '@nestjs/jwt';

import { JwtWrapperService } from 'src/engine/core-modules/jwt/services/jwt-wrapper.service';
import { MyBotIAConfigModule } from 'src/engine/core-modules/mybotia-config/mybotia-config.module';
import { MyBotIAConfigService } from 'src/engine/core-modules/mybotia-config/mybotia-config.service';

const InternalJwtModule = NestJwtModule.registerAsync({
  useFactory: async (mybotiaConfigService: MyBotIAConfigService) => {
    return {
      secret: mybotiaConfigService.get('APP_SECRET'),
      signOptions: {
        algorithm: 'HS256',
        expiresIn: mybotiaConfigService.get('ACCESS_TOKEN_EXPIRES_IN'),
      },
      verifyOptions: {
        algorithms: ['HS256'],
      },
    };
  },
  inject: [MyBotIAConfigService],
});

@Module({
  imports: [InternalJwtModule, MyBotIAConfigModule],
  controllers: [],
  providers: [JwtWrapperService],
  exports: [JwtWrapperService],
})
export class JwtModule {}
