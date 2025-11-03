import { IsOptional, IsString, MinLength, IsBoolean, IsNumber, IsEnum, IsDate, IsUUID } from 'class-validator';

export class CreateCustomerDto {
  @IsUUID()
  userId!: string;

  @IsString()
  @MinLength(1)
  name!: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  address?: string;
}

export class UpdateCustomerDto {
  @IsOptional()
  @IsUUID()
  userId?: string | undefined;

  @IsOptional()
  @IsString()
  @MinLength(1)
  name?: string | undefined;

  @IsOptional()
  @IsOptional()
  @IsString()
  email?: string | undefined;

  @IsOptional()
  @IsOptional()
  @IsString()
  phone?: string | undefined;

  @IsOptional()
  @IsOptional()
  @IsString()
  address?: string | undefined;
}

export class CustomerResponseDto {
  id!: string;
  userId!: string;
  name!: string;
  email?: string;
  phone?: string;
  address?: string;
  createdAt!: Date;
  updatedAt!: Date;
}
