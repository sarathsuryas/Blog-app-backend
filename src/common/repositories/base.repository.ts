// common/repositories/base.repository.ts

import {
  Model,
  QueryFilter,
  UpdateQuery,
  QueryOptions,
  Document,
} from 'mongoose';
import { IBaseRepository } from '../interfaces/base.repository.interface';

export class BaseRepository<T extends Document> implements IBaseRepository<T> {
  constructor(protected readonly model: Model<T>) {}

  async create(document: Partial<T>): Promise<T> {
    const created = new this.model(document);
    return created.save();
  }

  async findOne(filter: QueryFilter<T>): Promise<T | null> {
    return this.model.findOne(filter).exec();
  }

  async findById(id: string): Promise<T | null> {
    return this.model.findById(id).exec();
  }

  async find(
    filter: QueryFilter<T> = {},
    options?: QueryOptions,
  ): Promise<T[]> {
    return this.model.find(filter, null, options).exec();
  }

  async updateOne(
    filter: QueryFilter<T>,
    update: UpdateQuery<T>,
    options: QueryOptions = { returnDocument: 'after' } ,
  ): Promise<T | null> {
    return this.model.findOneAndUpdate(filter, update, options).exec();
  }

  async updateById(id: string, update: UpdateQuery<T>): Promise<T | null> {
    return this.model.findByIdAndUpdate(id, update, { returnDocument: 'after' }).exec();
  }

  async deleteOne(filter: QueryFilter<T>): Promise<boolean> {
    const result = await this.model.deleteOne(filter).exec();
    return result.deletedCount === 1;
  }

  async deleteById(id: string): Promise<boolean> {
    const result = await this.model.findByIdAndDelete(id).exec();
    return !!result;
  }

  async count(filter: QueryFilter<T> = {}): Promise<number> {
    return this.model.countDocuments(filter).exec();
  }

  async exists(filter: QueryFilter<T>): Promise<boolean> {
    const result = await this.model.exists(filter);
    return !!result;
  }
}
