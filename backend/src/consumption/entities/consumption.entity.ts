import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Location } from '../../locations/entities/location.entity';

@Entity('consumptions')
export class Consumption {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Location, (location) => location.consumptions)
  @JoinColumn({ name: 'locationId' })
  location: Location;

  @Column()
  locationId: string;

  // Datos para medidores monofásicos
  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  voltage: number; // Voltaje en V

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  current: number; // Corriente en A

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  power: number; // Potencia en W

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  energy: number; // Energía en kWh

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  powerFactor: number; // Factor de potencia

  // Datos para medidores trifásicos
  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  voltageL1: number; // Voltaje Fase 1

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  voltageL2: number; // Voltaje Fase 2

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  voltageL3: number; // Voltaje Fase 3

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  currentL1: number; // Corriente Fase 1

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  currentL2: number; // Corriente Fase 2

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  currentL3: number; // Corriente Fase 3

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  powerL1: number; // Potencia Fase 1

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  powerL2: number; // Potencia Fase 2

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  powerL3: number; // Potencia Fase 3

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  totalPower: number; // Potencia Total

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  frequency: number; // Frecuencia en Hz

  @Column({ nullable: true })
  source: string; // mqtt, manual, etc.

  @CreateDateColumn()
  timestamp: Date;
}


