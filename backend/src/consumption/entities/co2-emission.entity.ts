import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Location } from '../../locations/entities/location.entity';

@Entity('co2_emissions')
export class CO2Emission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Location)
  @JoinColumn({ name: 'locationId' })
  location: Location;

  @Column()
  locationId: string;

  @Column('decimal', { precision: 10, scale: 2 })
  energyConsumed: number; // kWh

  @Column('decimal', { precision: 10, scale: 3, default: 0.5 })
  co2Factor: number; // Factor de emisión (por defecto 0.5 kgCO2/kWh)

  @Column('decimal', { precision: 10, scale: 2 })
  co2Emission: number; // kg CO2 = energyConsumed × co2Factor

  @Column({ type: 'varchar', length: 20 })
  period: string; // daily, monthly, yearly

  @Column({ type: 'date', nullable: true })
  periodStart: Date;

  @Column({ type: 'date', nullable: true })
  periodEnd: Date;

  @CreateDateColumn()
  timestamp: Date;
}



