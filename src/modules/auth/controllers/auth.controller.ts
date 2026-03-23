import { Body, Controller, Inject, Post } from '@nestjs/common';
import { AUTH_SERVICE } from 'src/common/constants/inject-tokens';
import { IAuthService } from '../interfaces/auth.service.interface';
import { RegisterDto } from '../dtos/register.dto';

@Controller('auth')
export class AuthController {
  constructor(
    @Inject(AUTH_SERVICE) private readonly authService: IAuthService,
  ) {}

  @Post('register')
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }
}
