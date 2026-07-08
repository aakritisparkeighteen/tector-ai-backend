import { RequestMethod } from '@nestjs/common';

// Routes excluded from AuthMiddleware and AccessControlMiddleware. Both the
// versioned and unversioned forms are listed so exclusion holds regardless of
// how URI versioning composes the matched path.
export const publicPaths: { path: string; method: RequestMethod }[] = [
  { path: 'auth/login', method: RequestMethod.POST },
  { path: 'auth/register', method: RequestMethod.POST },
  { path: 'v1/auth/login', method: RequestMethod.POST },
  { path: 'v1/auth/register', method: RequestMethod.POST },
];
