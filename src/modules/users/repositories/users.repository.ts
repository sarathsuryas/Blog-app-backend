import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IUsersRepository } from '../interfaces/users.repository.interface';
import { User, UserDocument } from '../schemas/user.shema';
import { BaseRepository } from 'src/common/repositories/base.repository';

@Injectable()
export class UsersRepository
  extends BaseRepository<UserDocument>
  implements IUsersRepository
{
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {
    super(userModel);
  }
}
