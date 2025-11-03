import { UnitOfWork } from '@/core/database/unit-of-work.service';
import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateCustomerDto, CustomerResponseDto, UpdateCustomerDto } from '@saas-template/core';
import type { Customer } from '@saas-template/database';
import { CustomersRepository } from './customers.repository';

@Injectable()
export class CustomersService {
  constructor(
    private readonly customersRepository: CustomersRepository,
    private readonly uow: UnitOfWork
  ) {}

  async findAll(userId: string): Promise<CustomerResponseDto[]> {
    const customers = await this.customersRepository.findAll(userId);
    return customers.map((customer: Customer) => this.toResponseDto(customer));
  }

  async findOne(id: string, userId: string): Promise<CustomerResponseDto> {
    const customer = await this.customersRepository.findById(id, userId);
    if (!customer) {
      throw new NotFoundException('Customer not found');
    }
    return this.toResponseDto(customer);
  }

  async create(userId: string, dto: CreateCustomerDto): Promise<CustomerResponseDto> {
    return this.uow.execute(async () => {
      const customer = await this.customersRepository.create(userId, dto);
      return this.toResponseDto(customer);
    });
  }

  async update(id: string, userId: string, dto: UpdateCustomerDto): Promise<CustomerResponseDto> {
    return this.uow.execute(async () => {
      const customer = await this.customersRepository.update(id, userId, dto);
      if (!customer) {
        throw new NotFoundException('Customer not found');
      }
      return this.toResponseDto(customer);
    });
  }

  async remove(id: string, userId: string): Promise<void> {
    return this.uow.execute(async () => {
      const deleted = await this.customersRepository.remove(id, userId);
      if (!deleted) {
        throw new NotFoundException('Customer not found');
      }
    });
  }

  private toResponseDto(customer: Customer): CustomerResponseDto {
    return {
      id: customer.id,
      userId: customer.userId,
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      createdAt: customer.createdAt,
      updatedAt: customer.updatedAt,
    };
  }
}
