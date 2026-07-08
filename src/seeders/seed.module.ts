import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '~/user/entities/user.entity';
import { dataSourceOptions } from '../../ormconfig';
import { SeedService } from './seed.service';
import { UserSeedService } from './user.seed';

// Standalone module bootstrapped via NestFactory.createApplicationContext in
// seed.ts — no HTTP server. Uses the CLI datasource (ormconfig) and registers
// each domain's repository via forFeature. Add entities + seed providers here
// as new domain seeders are introduced.
@Module({
  imports: [
    TypeOrmModule.forRoot({ ...dataSourceOptions, entities: ['src/**/*.entity.ts'] }),
    TypeOrmModule.forFeature([User]),
  ],
  providers: [SeedService, UserSeedService],
})
export class SeedModule {}
