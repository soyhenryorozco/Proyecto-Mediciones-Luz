import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Location } from '../../locations/entities/location.entity';

@Entity('thd_measurements')
export class THDMeasurement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Location)
  @JoinColumn({ name: 'locationId' })
  location: Location;

  @Column()
  locationId: string;

  // THD Voltaje por fase (%)
  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  thdVoltageL1: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  thdVoltageL2: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  thdVoltageL3: number;

  // THD Corriente por fase (%)
  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  thdCurrentL1: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  thdCurrentL2: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  thdCurrentL3: number;

  // THD promedio
  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  thdVoltageAvg: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  thdCurrentAvg: number;

  // Para medidores monofásicos
  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  thdVoltage: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  thdCurrent: number;

  @Column({ nullable: true })
  source: string; // mqtt, manual

  @CreateDateColumn()
  timestamp: Date;
}



