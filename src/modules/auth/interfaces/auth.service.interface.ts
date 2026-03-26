import { LoginDto } from '../dtos/login.dto';
import { RefreshTokenDto } from '../dtos/refresh-token.dto';
import { RegisterDto } from '../dtos/register.dto';

export interface IAuthService {
  register(registerDto: RegisterDto): Promise<{
    message: string;
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
      bio: string;
      avatar: string;
      isActive: boolean;
      createdAt?: Date;
      updatedAt?: Date;
    };
    redirectUrl: string;
  }>;
  login(loginDto: LoginDto): Promise<{
    message: string;
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
      bio: string;
      avatar: string;
      isActive: boolean;
      createdAt?: Date;
      updatedAt?: Date;
    };
    tokens: {
      accessToken: string;
      refreshToken: string;
    };
  }>;
  refreshTokens(
    userId: string,
    refreshTokenDto: RefreshTokenDto,
  ): Promise<{
    message: string;
    tokens: {
      accessToken: string;
      refreshToken: string;
    };
  }>;
  getProfile(userId: string): Promise<{
    id: string;
    name: string;
    email: string;
    role: string;
    bio: string;
    avatar: string;
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
  }>;
}
