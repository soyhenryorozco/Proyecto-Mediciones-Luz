import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tariff } from './entities/tariff.entity';
import { CreateTariffDto } from './dto/create-tariff.dto';
import { UpdateTariffDto } from './dto/update-tariff.dto';

@Injectable()
export class TariffService {
  constructor(
    @InjectRepository(Tariff)
    private tariffRepository: Repository<Tariff>,
  ) {}

  async create(createTariffDto: CreateTariffDto): Promise<Tariff> {
    const tariff = this.tariffRepository.create({
      ...createTariffDto,
      applicableFrom: createTariffDto.applicableFrom ? new Date(createTariffDto.applicableFrom) : null,
      applicableTo: createTariffDto.applicableTo ? new Date(createTariffDto.applicableTo) : null,
    });

    return await this.tariffRepository.save(tariff);
  }

  async findAll(): Promise<Tariff[]> {
    return await this.tariffRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findActive(): Promise<Tariff[]> {
    return await this.tariffRepository.find({
      where: { isActive: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Tariff> {
    const tariff = await this.tariffRepository.findOne({ where: { id } });

    if (!tariff) {
      throw new NotFoundException('Tarifa no encontrada');
    }

    return tariff;
  }

  async update(id: string, updateTariffDto: UpdateTariffDto): Promise<Tariff> {
    const tariff = await this.findOne(id);

    if (updateTariffDto.applicableFrom) {
      updateTariffDto.applicableFrom = new Date(updateTariffDto.applicableFrom) as any;
    }

    if (updateTariffDto.applicableTo) {
      updateTariffDto.applicableTo = new Date(updateTariffDto.applicableTo) as any;
    }

    Object.assign(tariff, updateTariffDto);
    return await this.tariffRepository.save(tariff);
  }

  async remove(id: string): Promise<void> {
    const tariff = await this.findOne(id);
    await this.tariffRepository.remove(tariff);
  }

  // Calcular facturación con tarifa
  async calculateBilling(tariffId: string, energyConsumed: number): Promise<any> {
    const tariff = await this.findOne(tariffId);

    const subtotal = energyConsumed * parseFloat(tariff.pricePerKwh.toString());
    const taxes = (subtotal * parseFloat(tariff.taxRate.toString())) / 100;
    const fixedCharge = parseFloat(tariff.fixedCharge.toString());
    const total = subtotal + taxes + fixedCharge;

    return {
      tariff: {
        id: tariff.id,
        name: tariff.name,
        type: tariff.type,
        pricePerKwh: tariff.pricePerKwh,
      },
      energyConsumed,
      subtotal: parseFloat(subtotal.toFixed(2)),
      taxes: parseFloat(taxes.toFixed(2)),
      fixedCharge: parseFloat(fixedCharge.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
    };
  }
}



