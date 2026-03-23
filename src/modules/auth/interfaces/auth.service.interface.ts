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
}
