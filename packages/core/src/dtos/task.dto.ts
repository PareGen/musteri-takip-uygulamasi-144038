import { IsOptional, IsString, MinLength, IsBoolean, IsNumber, IsEnum, IsDate, IsUUID } from 'class-validator';

export enum TaskStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED'
}

export class CreateTaskDto {
  @IsUUID()
  customerId!: string;

  @IsUUID()
  assignedTo!: string;

  @IsString()
  @MinLength(1)
  description!: string;

  @IsEnum(TaskStatus)
  status!: TaskStatus;

  @IsOptional()
  @IsDate()
  dueDate?: Date;
}

export class UpdateTaskDto {
  @IsOptional()
  @IsUUID()
  customerId?: string | undefined;

  @IsOptional()
  @IsUUID()
  assignedTo?: string | undefined;

  @IsOptional()
  @IsString()
  @MinLength(1)
  description?: string | undefined;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus | undefined;

  @IsOptional()
  @IsOptional()
  @IsDate()
  dueDate?: Date | undefined;
}

export class TaskResponseDto {
  id!: string;
  customerId!: string;
  assignedTo!: string;
  description!: string;
  status!: TaskStatus;
  dueDate?: Date;
  createdAt!: Date;
  updatedAt!: Date;
}
