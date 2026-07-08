import { Global, Module } from '@nestjs/common';
import { AccessControlService } from './service/accessControl.service';

// Global so AccessControlMiddleware (registered in AppModule) can resolve the
// service without every consumer re-importing this module.
@Global()
@Module({
  providers: [AccessControlService],
  exports: [AccessControlService],
})
export class AccessControlModule {}
