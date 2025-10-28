import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum TariffType {
  BT1 = 'BT1',
  BT2 = 'BT2',
  BT3 = 'BT3',
  MT = 'MT',
  CUSTOM = 'CUSTOM',
}

@Entity('tariffs')
export class Tariff {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column({
    type: 'enum',
    enum: TariffType,
    default: TariffType.BT1,
  })
  type: TariffType;

  @Column('decimal', { precision: 10, scale: 2 })
  pricePerKwh: number; // Precio por kWh

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  fixedCharge: number; // Cargo fijo mensual

  @Column('decimal', { precision: 5, scale: 2, default: 0 })
  taxRate: number; // Tasa de impuesto (%)

  @Column({ default: true })
  isActive: boolean;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  applicableFrom: Date;

  @Column({ nullable: true })
  applicableTo: Date;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}



