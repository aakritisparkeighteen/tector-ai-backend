import { Injectable, OnModuleInit } from '@nestjs/common';
import { Enforcer, newEnforcer } from 'casbin';
import { join } from 'path';

// Wraps a Casbin enforcer built from the RBAC model + policy files. The
// enforcer is created once at startup and reused for every permission check.
@Injectable()
export class AccessControlService implements OnModuleInit {
  private enforcer!: Enforcer;

  async onModuleInit(): Promise<void> {
    this.enforcer = await newEnforcer(
      join(__dirname, '..', 'model.conf'),
      join(__dirname, '..', 'policy.csv'),
    );
  }

  checkPermission(role: string, resource: string, action: string): Promise<boolean> {
    return this.enforcer.enforce(role, resource, action);
  }
}
