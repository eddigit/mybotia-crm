import {
  type CanActivate,
  type ExecutionContext,
  Injectable,
} from '@nestjs/common';

import { MyBotIAConfigService } from 'src/engine/core-modules/mybotia-config/mybotia-config.service';

@Injectable()
export class BillingDisabledGuard implements CanActivate {
  constructor(private readonly mybotiaConfigService: MyBotIAConfigService) {}

  canActivate(_context: ExecutionContext): boolean {
    return !this.mybotiaConfigService.isBillingEnabled();
  }
}
