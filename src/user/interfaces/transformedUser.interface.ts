import { Role } from '~/common/constants/roles.constant';

// Public shape of a user — never exposes the password hash.
export interface TransformedUser {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}
