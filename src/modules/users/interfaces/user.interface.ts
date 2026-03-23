export interface IUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  bio: string;
  avatar: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
