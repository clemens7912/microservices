import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum AccountType {
  SAVINGS = 'savings',
  CURRENT = 'current',
}

export enum AccountStatus {
  ACTIVE = 'active',
  FROZEN = 'frozen',
  CLOSED = 'closed',
}

export enum TransactionType {
  CREDIT = 'credit',
  DEBIT = 'debit',
}

export class DecimalColumnTransformer {
  to(data: number): number {
    return data;
  }
  from(data: string): number {
    return parseFloat(data);
  }
}

@Entity()
export class Account {
  @PrimaryGeneratedColumn()
  declare id: number;

  @Column({ name: 'user_id' })
  declare userId: number;

  @Column({
    unique: true,
    name: 'account_number',
    length: 15,
    comment: 'Numeric account identifier stored as string',
  })
  declare accountNumber: string;

  @Column({ name: 'account_name', nullable: true })
  declare accountName: string;

  @Column({
    name: 'account_type',
    type: 'enum',
    enum: AccountType,
    default: AccountType.SAVINGS,
  })
  declare accountType: AccountType;

  @Column({
    name: 'account_status',
    type: 'enum',
    enum: AccountStatus,
    default: AccountStatus.ACTIVE,
  })
  declare accountStatus: AccountStatus;

  @Column({
    name: 'balance',
    type: 'decimal',
    precision: 10,
    scale: 2,
    default: 0,
    transformer: new DecimalColumnTransformer(),
  })
  declare balance: number;

  @Column({ name: 'currency', default: 'INR', length: 3 })
  declare currency: string;

  @CreateDateColumn({ name: 'created_at' })
  declare createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  declare updatedAt: Date;

  @Column({ name: 'closed_at', nullable: true })
  declare closedAt: Date;
}