import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY } from 'src/common/constants/inject-tokens';
import { IUsersRepository } from '../interfaces/users.repository.interface';
import { IUsersService } from '../interfaces/users.service.interface';
import { UserDocument } from '../schemas/user.shema';

@Injectable()
export class UsersService implements IUsersService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly usersRepository: IUsersRepository,
  ) {}

  findByEmail(email: string): Promise<UserDocument | null> {
    return this.usersRepository.findOne({
      email: email.toLowerCase().trim(),
    });
  }

  findById(id: string): Promise<UserDocument | null> {
    return this.usersRepository.findById(id);
  }

  createUser(input: {
    name: string;
    email: string;
    password: string;
  }): Promise<UserDocument> {
    return this.usersRepository.create({
      ...input,
      email: input.email.toLowerCase().trim(),
      name: input.name.trim(),
    });
  }

  updateRefreshToken(
    userId: string,
    refreshToken: string | null,
  ): Promise<UserDocument | null> {
    return this.usersRepository.updateById(userId, {
      refreshToken,
    });
  }
}
