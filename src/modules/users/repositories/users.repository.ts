import { Injectable } from '@nestjs/common';
import { IUsersRepository } from './users.repository.interface';
import { UserDocument } from '../schemas/user.shema';
import { BaseRepository } from 'src/common/repositories/base.repository';

@Injectable()
export class UsersRepository
  extends BaseRepository<UserDocument>
  implements IUsersRepository {}
