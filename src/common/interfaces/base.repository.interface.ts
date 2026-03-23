// common/interfaces/base.repository.interface.ts

import { QueryFilter, UpdateQuery, QueryOptions } from 'mongoose';

export interface IBaseRepository<T> {
  create(document: Partial<T>): Promise<T>;

  findOne(filter: QueryFilter<T>): Promise<T | null>;

  findById(id: string): Promise<T | null>;

  find(filter: QueryFilter<T>, options?: QueryOptions): Promise<T[]>;

  updateOne(
    filter: QueryFilter<T>,
    update: UpdateQuery<T>,
    options?: QueryOptions,
  ): Promise<T | null>;

  updateById(id: string, update: UpdateQuery<T>): Promise<T | null>;

  deleteOne(filter: QueryFilter<T>): Promise<boolean>;

  deleteById(id: string): Promise<boolean>;

  count(filter: QueryFilter<T>): Promise<number>;

  exists(filter: QueryFilter<T>): Promise<boolean>;
}
