import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { SeedModule } from './seed.module';
import { SeedService } from './seed.service';

async function bootstrap(): Promise<void> {
  const logger = new Logger('Seed');

  try {
    logger.log('Starting application context...');
    const app = await NestFactory.createApplicationContext(SeedModule);

    logger.log('Getting seed service...');
    const seedService = app.get(SeedService);

    logger.log('Running seed...');
    await seedService.seed();

    await app.close();
    logger.log('Seed completed successfully');
    process.exit(0);
  } catch (error) {
    const err = error as Error;
    logger.error(`Seed failed: ${err.message}`, err.stack);
    process.exit(1);
  }
}

void bootstrap();
