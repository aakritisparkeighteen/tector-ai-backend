import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { Role } from '~/common/constants/roles.constant';
import { User } from '~/user/entities/user.entity';

// Per-domain seed service. Orchestrated by SeedService. Mirror this shape for
// each new domain: inject its repository, expose an idempotent seed().
@Injectable()
export class UserSeedService {
  private readonly logger = new Logger(UserSeedService.name);

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async seed(): Promise<void> {
    const email = process.env.SEED_ADMIN_EMAIL ?? 'admin@example.com';
    const password = process.env.SEED_ADMIN_PASSWORD ?? 'ChangeMe123!';

    const existing = await this.userRepository.findOne({ where: { email } });
    if (existing) {
      this.logger.log(`Admin ${email} already exists — skipping`);
      return;
    }

    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS ?? '10', 10);
    await this.userRepository.save(
      this.userRepository.create({
        email,
        password: await bcrypt.hash(password, saltRounds),
        fullName: 'System Admin',
        role: Role.Admin,
      }),
    );
    this.logger.log(`Admin ${email} created (change the password)`);
  }
}
