import { IUser } from '../modules/users/interfaces/user.interface';

declare global {
  namespace Express {
    interface Request {
      user?: IUser;
    }
  }

  namespace NodeJS {
    interface ProcessEnv {
      PORT: string;
      MONGODB_URI: string;
      JWT_SECRET: string;
      JWT_EXPIRES_IN: string;
      FRONTEND_URL?: string;
    }
  }

  type PaginationQuery = {
    page?: number;
    limit?: number;
  };

  type ApiResponse<T> = {
    success: boolean;
    message?: string;
    data?: T;
  };

  type UserRole = 'user' | 'author' | 'admin';
}
