import { api } from '@/lib/api';
import type { CustomerResponseDto, CreateCustomerDto, UpdateCustomerDto } from '@saas-template/core';

export const customersService = {
  async getAll(): Promise<CustomerResponseDto[]> {
    const response = await api.get('/customers');
    return response.data;
  },

  async getById(id: string): Promise<CustomerResponseDto> {
    const response = await api.get(`/customers/${id}`);
    return response.data;
  },

  async create(data: CreateCustomerDto): Promise<CustomerResponseDto> {
    const response = await api.post('/customers', data);
    return response.data;
  },

  async update(id: string, data: UpdateCustomerDto): Promise<CustomerResponseDto> {
    const response = await api.put(`/customers/${id}`, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/customers/${id}`);
  },
};
