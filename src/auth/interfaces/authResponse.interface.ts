import { TransformedUser } from '~/user/interfaces/transformedUser.interface';

export interface AuthResponse {
  accessToken: string;
  user: TransformedUser;
}
