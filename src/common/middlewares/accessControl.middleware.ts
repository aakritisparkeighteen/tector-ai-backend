import { ForbiddenException, Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Response } from 'express';
import { AccessControlService } from '~/accessControl/service/accessControl.service';
import { AuthResponseMessages } from '~/auth/message/en';
import { AuthenticatedRequest } from './authenticatedRequest.interface';

const methodAction: Record<string, string> = {
  GET: 'read',
  POST: 'create',
  PUT: 'update',
  PATCH: 'update',
  DELETE: 'delete',
};

// Runs after AuthMiddleware. Maps the HTTP method to a Casbin action and
// checks the authenticated user's role against the request path.
@Injectable()
export class AccessControlMiddleware implements NestMiddleware {
  constructor(private readonly accessControlService: AccessControlService) {}

  async use(req: AuthenticatedRequest, _res: Response, next: NextFunction): Promise<void> {
    const role = req.user?.role;
    if (!role) {
      throw new ForbiddenException(AuthResponseMessages.NO_ROLE);
    }

    const action = methodAction[req.method] ?? 'read';
    const allowed = await this.accessControlService.checkPermission(role, req.baseUrl, action);
    if (!allowed) {
      throw new ForbiddenException(AuthResponseMessages.INSUFFICIENT_PERMISSIONS);
    }
    next();
  }
}
