import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { Customer } from '@saas-template/database';
import type { CreateCustomerDto, UpdateCustomerDto } from '@saas-template/core';

@Injectable()
export class CustomersRepository extends Repository<Customer> {
  constructor(private dataSource: DataSource) {
    super(Customer, dataSource.createEntityManager());
  }

  async findAll(userId: string): Promise<Customer[]> {
    return this.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string, userId: string): Promise<Customer | null> {
    return this.findOne({
      where: { id, userId },
    });
  }

  async create(userId: string, dto: CreateCustomerDto): Promise<Customer> {
    const customer = this.create({
      ...dto,
      userId,
    });
    return this.save(customer);
  }

  async update(id: string, userId: string, dto: UpdateCustomerDto): Promise<Customer | null> {
    const customer = await this.findById(id, userId);
    if (!customer) {
      return null;
    }

    Object.assign(customer, dto);
    return this.save(customer);
  }

  async remove(id: string, userId: string): Promise<boolean> {
    const customer = await this.findById(id, userId);
    if (!customer) {
      return false;
    }

    await this.softRemove(customer);
    return true;
  }
}
