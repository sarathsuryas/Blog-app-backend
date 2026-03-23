import { IBaseRepository } from 'src/common/interfaces/base.repository.interface';
import { UserDocument } from '../schemas/user.shema';

export interface IUsersRepository extends IBaseRepository<UserDocument> {}
