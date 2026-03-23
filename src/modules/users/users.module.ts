import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  USER_REPOSITORY,
  USERS_SERVICE,
} from 'src/common/constants/inject-tokens';
import { UsersController } from './controllers/users.controller';
import { User, UserSchema } from './schemas/user.shema';
import { UsersRepository } from './repositories/users.repository';
import { UsersService } from './services/users.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  controllers: [UsersController],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: UsersRepository,
    },
    {
      provide: USERS_SERVICE,
      useClass: UsersService,
    },
  ],
  exports: [USER_REPOSITORY, USERS_SERVICE],
})
export class UsersModule {}
