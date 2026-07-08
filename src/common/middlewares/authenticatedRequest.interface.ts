import { Request } from 'express';
import { Role } from '~/common/constants/roles.constant';

export interface AuthUser {
  id: string;
  email: string;
  role: Role;
}

// Express request after AuthMiddleware has attached the decoded JWT subject.
export interface AuthenticatedRequest extends Request {
  user?: AuthUser;
}
