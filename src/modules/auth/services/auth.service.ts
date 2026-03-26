import {
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { randomBytes, scryptSync, timingSafeEqual } from 'crypto';
import type { StringValue } from 'ms';
import { USERS_SERVICE } from 'src/common/constants/inject-tokens';
import { IUsersService } from 'src/modules/users/interfaces/users.service.interface';
import { RegisterDto } from '../dtos/register.dto';
import { UserDocument } from 'src/modules/users/schemas/user.shema';
import { IAuthService } from '../interfaces/auth.service.interface';
import { LoginDto } from '../dtos/login.dto';
import { RefreshTokenDto } from '../dtos/refresh-token.dto';
import { JwtPayload } from '../types/jwt-payload.type';

@Injectable()
export class AuthService implements IAuthService {
  constructor(
    @Inject(USERS_SERVICE)
    private readonly usersService: IUsersService,
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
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

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(loginDto.email);

    if (!user || !this.verifyHashedValue(loginDto.password, user.password)) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const tokens = await this.generateTokens(user);
    await this.usersService.updateRefreshToken(
      user._id.toString(),
      this.hashValue(tokens.refreshToken),
    );

    return {
      message: 'Login successful',
      user: this.serializeUser(user),
      tokens,
    };
  }

  async refreshTokens(userId: string, refreshTokenDto: RefreshTokenDto) {
    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    if (
      !user.refreshToken ||
      !this.verifyHashedValue(refreshTokenDto.refreshToken, user.refreshToken)
    ) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const tokens = await this.generateTokens(user);
    await this.usersService.updateRefreshToken(
      user._id.toString(),
      this.hashValue(tokens.refreshToken),
    );

    return {
      message: 'Tokens refreshed successfully',
      tokens,
    };
  }

  async getProfile(userId: string) {
    const user = await this.usersService.findById(userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.serializeUser(user);
  }

  private hashPassword(password: string): string {
    return this.hashValue(password);
  }

  private hashValue(value: string): string {
    const salt = randomBytes(16).toString('hex');
    const hash = scryptSync(value, salt, 64).toString('hex');
    return `${salt}:${hash}`;
  }

  private verifyHashedValue(value: string, hashedValue: string): boolean {
    const [salt, storedHash] = hashedValue.split(':');

    if (!salt || !storedHash) {
      return false;
    }

    const computedHash = scryptSync(value, salt, 64);
    const storedHashBuffer = Buffer.from(storedHash, 'hex');

    return (
      computedHash.length === storedHashBuffer.length &&
      timingSafeEqual(computedHash, storedHashBuffer)
    );
  }

  private async generateTokens(user: UserDocument) {
    const payload: JwtPayload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
    };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: this.configService.getOrThrow<string>('jwt.secret'),
        expiresIn: this.configService.getOrThrow<StringValue>('jwt.expiresIn'),
      }),
      this.jwtService.signAsync(payload, {
        secret: this.configService.getOrThrow<string>('jwt.refreshSecret'),
        expiresIn: this.configService.getOrThrow<StringValue>(
          'jwt.refreshExpiresIn',
        ),
      }),
    ]);

    return {
      accessToken,
      refreshToken,
    };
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
