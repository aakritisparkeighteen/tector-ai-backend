import { Controller, Get, Param, Req } from '@nestjs/common';
import { AuthenticatedRequest } from '~/common/middlewares/authenticatedRequest.interface';
import { TransformedUser } from '../interfaces/transformedUser.interface';
import { UserService } from '../service/user.service';

@Controller({ path: 'users', version: '1' })
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('me')
  getMe(@Req() req: AuthenticatedRequest): Promise<TransformedUser> {
    return this.userService.findById(req.user!.id);
  }

  @Get(':id')
  getById(@Param('id') id: string): Promise<TransformedUser> {
    return this.userService.findById(id);
  }
}
