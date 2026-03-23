import { UserDocument } from '../schemas/user.shema';

export interface IUsersService {
  findByEmail(email: string): Promise<UserDocument | null>;
  createUser(input: {
    name: string;
    email: string;
    password: string;
  }): Promise<UserDocument>;
}
