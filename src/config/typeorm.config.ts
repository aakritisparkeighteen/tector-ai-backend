import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

// Shared TypeORM connection options built from ConfigService, used by both the
// application (AppModule) and the seeder (SeedModule).
export const typeOrmConfig = (config: ConfigService): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: config.get<string>('database.host'),
  port: config.get<number>('database.port'),
  username: config.get<string>('database.username'),
  password: config.get<string>('database.password'),
  database: config.get<string>('database.name'),
  ssl: config.get<boolean>('database.ssl') ? { rejectUnauthorized: false } : false,
  autoLoadEntities: true,
  synchronize: false,
});
