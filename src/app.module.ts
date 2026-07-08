import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AccessControlModule } from '~/accessControl/accessControl.module';
import { AuthModule } from '~/auth/auth.module';
import { publicPaths } from '~/common/constants/publicPaths.constant';
import { AccessControlMiddleware } from '~/common/middlewares/accessControl.middleware';
import { AuthMiddleware } from '~/common/middlewares/auth.middleware';
import configuration from '~/config/configuration';
import { typeOrmConfig } from '~/config/typeorm.config';
import { UserModule } from '~/user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [configuration] }),
    TypeOrmModule.forRootAsync({ inject: [ConfigService], useFactory: typeOrmConfig }),
    AccessControlModule,
    AuthModule,
    UserModule,
  ],
  providers: [AuthMiddleware, AccessControlMiddleware],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(AuthMiddleware, AccessControlMiddleware)
      .exclude(...publicPaths)
      .forRoutes('*');
  }
}
