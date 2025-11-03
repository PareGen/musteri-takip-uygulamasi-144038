import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import type { Customer } from './customer.entity';
import type { User } from './user.entity';

@Entity({ name: 'tasks' })
export class Task extends BaseEntity {
  @Column()
  description!: string;

  @Column({ type: 'enum', enum: ['PENDING', 'COMPLETED', 'CANCELLED'] })
  @Index('idx_tasks_status')
  status!: 'PENDING' | 'COMPLETED' | 'CANCELLED';

  @Column({ type: 'timestamp with time zone', nullable: true, name: 'due_date' })
  dueDate?: Date;


@Column({ name: 'customer_id' })
  customerId!: string;

  @Index('idx_tasks_customer_id')
  @ManyToOne('Customer', 'tasks')
  @JoinColumn({ name: 'customer_id' })
  customer!: Customer;

  @Column({ name: 'assigned_to' })
  assignedTo!: string;

  @Index('idx_tasks_assigned_to')
  @ManyToOne('User', 'tasks')
  @JoinColumn({ name: 'assigned_to' })
  user!: User;
}
