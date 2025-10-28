import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Location } from '../../locations/entities/location.entity';

@Entity('expenses')
export class Expense {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Location)
  @JoinColumn({ name: 'locationId' })
  location: Location;

  @Column()
  locationId: string;

  @Column('decimal', { precision: 10, scale: 2 })
  energyConsumed: number; // kWh consumidos en el periodo

  @Column('decimal', { precision: 10, scale: 2 })
  costPerKwh: number; // Costo por kWh

  @Column('decimal', { precision: 10, scale: 2 })
  totalCost: number; // Costo total

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  taxes: number; // Impuestos

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  additionalCharges: number; // Cargos adicionales

  @Column('decimal', { precision: 10, scale: 2 })
  finalAmount: number; // Monto final con impuestos y cargos

  @Column({ type: 'date' })
  periodStart: Date;

  @Column({ type: 'date' })
  periodEnd: Date;

  @Column({
    type: 'enum',
    enum: ['pending', 'paid', 'overdue'],
    default: 'pending',
  })
  status: string;

  @Column({ nullable: true })
  notes: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}


