import { Column, Entity, Index, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import type { User } from './user.entity';

@Entity({ name: 'customers' })
export class Customer extends BaseEntity {
  @Column()
  name!: string;

  @Column({ nullable: true, unique: true })
  @Index('idx_customers_email', { unique: true })
  email?: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  address?: string;


@Column({ name: 'user_id' })
  userId!: string;

  @Index('idx_customers_user_id')
  @ManyToOne('User', 'customers')
  @JoinColumn({ name: 'user_id' })
  user!: User;
}
