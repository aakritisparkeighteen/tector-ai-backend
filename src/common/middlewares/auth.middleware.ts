import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { NextFunction, Response } from 'express';
import { AuthResponseMessages } from '~/auth/message/en';
import { AuthenticatedRequest, AuthUser } from './authenticatedRequest.interface';

// Parses the Bearer token, verifies it via JwtService, and attaches the
// decoded subject to req.user. Public routes are excluded in AppModule.
@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly jwtService: JwtService) {}

  use(req: AuthenticatedRequest, _res: Response, next: NextFunction): void {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      throw new UnauthorizedException(AuthResponseMessages.MISSING_TOKEN);
    }

    try {
      req.user = this.jwtService.verify<AuthUser>(header.slice('Bearer '.length));
    } catch {
      throw new UnauthorizedException(AuthResponseMessages.INVALID_TOKEN);
    }
    next();
  }
}
