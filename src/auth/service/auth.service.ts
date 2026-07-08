import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { AuthUser } from '~/common/middlewares/authenticatedRequest.interface';
import { CreateUserDto } from '~/user/dto/createUser.dto';
import { UserService } from '~/user/service/user.service';
import { LoginDto } from '../dto/login.dto';
import { AuthResponse } from '../interfaces/authResponse.interface';
import { AuthResponseMessages } from '../message/en';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async register(createUserDto: CreateUserDto): Promise<AuthResponse> {
    const user = await this.userService.create(createUserDto);
    return { accessToken: this.signToken(user), user };
  }

  async login(loginDto: LoginDto): Promise<AuthResponse> {
    const user = await this.userService.findByEmailWithPassword(loginDto.email);
    if (!user || !(await bcrypt.compare(loginDto.password, user.password))) {
      throw new UnauthorizedException(AuthResponseMessages.INVALID_CREDENTIALS);
    }

    const transformed = this.userService.transformUser(user);
    return { accessToken: this.signToken(transformed), user: transformed };
  }

  private signToken(user: AuthUser): string {
    return this.jwtService.sign({ id: user.id, email: user.email, role: user.role });
  }
}
