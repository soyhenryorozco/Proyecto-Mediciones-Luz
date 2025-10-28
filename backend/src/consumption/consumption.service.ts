import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Consumption } from './entities/consumption.entity';
import { CreateConsumptionDto } from './dto/create-consumption.dto';
import { QueryConsumptionDto } from './dto/query-consumption.dto';

@Injectable()
export class ConsumptionService {
  constructor(
    @InjectRepository(Consumption)
    private consumptionRepository: Repository<Consumption>,
  ) {}

  async create(createConsumptionDto: CreateConsumptionDto): Promise<Consumption> {
    const consumption = this.consumptionRepository.create(createConsumptionDto);
    return await this.consumptionRepository.save(consumption);
  }

  async findAll(query: QueryConsumptionDto, userId?: string): Promise<Consumption[]> {
    const { locationId, startDate, endDate } = query;
    const where: any = {};

    if (locationId) {
      where.locationId = locationId;
    }

    if (startDate && endDate) {
      where.timestamp = Between(new Date(startDate), new Date(endDate));
    }

    const queryBuilder = this.consumptionRepository.createQueryBuilder('consumption')
      .leftJoinAndSelect('consumption.location', 'location')
      .where(where);

    // Si no es super admin, filtrar por ubicaciones del usuario
    if (userId) {
      queryBuilder.andWhere('location.userId = :userId', { userId });
    }

    return await queryBuilder
      .orderBy('consumption.timestamp', 'DESC')
      .limit(1000)
      .getMany();
  }

  async findOne(id: string): Promise<Consumption> {
    const consumption = await this.consumptionRepository.findOne({
      where: { id },
      relations: ['location'],
    });

    if (!consumption) {
      throw new NotFoundException('Registro de consumo no encontrado');
    }

    return consumption;
  }

  async findByLocation(locationId: string, limit: number = 100): Promise<Consumption[]> {
    return await this.consumptionRepository.find({
      where: { locationId },
      order: { timestamp: 'DESC' },
      take: limit,
    });
  }

  async getLatestByLocation(locationId: string): Promise<Consumption> {
    const consumption = await this.consumptionRepository.findOne({
      where: { locationId },
      order: { timestamp: 'DESC' },
    });

    if (!consumption) {
      throw new NotFoundException('No hay registros de consumo para esta ubicación');
    }

    return consumption;
  }

  async getStatsByLocation(locationId: string, days: number = 7) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const consumptions = await this.consumptionRepository.find({
      where: {
        locationId,
        timestamp: Between(startDate, new Date()),
      },
      order: { timestamp: 'ASC' },
    });

    if (consumptions.length === 0) {
      return {
        total: 0,
        average: 0,
        max: 0,
        min: 0,
        count: 0,
      };
    }

    const energyValues = consumptions.map((c) => c.energy || c.totalPower || 0);
    const total = energyValues.reduce((sum, val) => sum + val, 0);
    const average = total / energyValues.length;
    const max = Math.max(...energyValues);
    const min = Math.min(...energyValues);

    return {
      total: parseFloat(total.toFixed(2)),
      average: parseFloat(average.toFixed(2)),
      max: parseFloat(max.toFixed(2)),
      min: parseFloat(min.toFixed(2)),
      count: consumptions.length,
      period: `${days} días`,
      data: consumptions,
    };
  }

  async remove(id: string): Promise<void> {
    const consumption = await this.findOne(id);
    await this.consumptionRepository.remove(consumption);
  }
}


