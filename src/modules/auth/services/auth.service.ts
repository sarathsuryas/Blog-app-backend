import {
  ConflictException,
  Inject,
  Injectable,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomBytes, scryptSync } from 'crypto';
import { USERS_SERVICE } from 'src/common/constants/inject-tokens';
import { IUsersService } from 'src/modules/users/interfaces/users.service.interface';
import { RegisterDto } from '../dtos/register.dto';
import { UserDocument } from 'src/modules/users/schemas/user.shema';
import { IAuthService } from '../interfaces/auth.service.interface';

@Injectable()
export class AuthService implements IAuthService {
  constructor(
    @Inject(USERS_SERVICE)
    private readonly usersService: IUsersService,
    private readonly configService: ConfigService,
  ) {}

  async register(registerDto: RegisterDto) {
    const existingUser = await this.usersService.findByEmail(registerDto.email);
    if (existingUser) {
      throw new ConflictException('Email is already registered');
    }

    try {
      const hashedPassword = this.hashPassword(registerDto.password);
      const user = await this.usersService.createUser({
        name: registerDto.name,
        email: registerDto.email,
        password: hashedPassword,
      });

      return {
        message: 'User registered successfully',
        user: this.serializeUser(user),
        redirectUrl: this.buildRedirectUrl(),
      };
    } catch (error: unknown) {
      if (this.isDuplicateEmailError(error)) {
        throw new ConflictException('Email is already registered');
      }

      throw error;
    }
  }

  private hashPassword(password: string): string {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(password, salt, 64).toString('hex');
    return `${salt}:${hash}`;
  }

  private buildRedirectUrl(): string {
    const frontendUrl =
      this.configService.get<string>('frontend.url') ?? 'http://localhost:5173';
    return `${frontendUrl.replace(/\/$/, '')}/login?registered=true`;
  }

  private serializeUser(user: UserDocument) {
    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      bio: user.bio,
      avatar: user.avatar,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  private isDuplicateEmailError(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    );
  }
}
