import { Injectable, Logger } from '@nestjs/common';
import { UserSeedService } from './user.seed';

// Orchestrates the per-domain seed services in order. Add a constructor
// dependency and a call in seed() for each new domain seeder.
@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(private readonly userSeedService: UserSeedService) {}

  async seed(): Promise<void> {
    try {
      this.logger.log('Starting seed process...');

      await this.userSeedService.seed();
      this.logger.log('Users seeded successfully');

      this.logger.log('Seed process completed successfully');
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Seed process failed: ${err.message}`, err.stack);
      throw error;
    }
  }
}
