import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { THDMeasurement } from './entities/thd.entity';
import { CreateTHDDto } from './dto/create-thd.dto';

@Injectable()
export class THDService {
  constructor(
    @InjectRepository(THDMeasurement)
    private thdRepository: Repository<THDMeasurement>,
  ) {}

  async create(createTHDDto: CreateTHDDto): Promise<THDMeasurement> {
    // Calcular promedios si es trifásico
    let thdVoltageAvg, thdCurrentAvg;

    if (createTHDDto.thdVoltageL1 && createTHDDto.thdVoltageL2 && createTHDDto.thdVoltageL3) {
      thdVoltageAvg = (createTHDDto.thdVoltageL1 + createTHDDto.thdVoltageL2 + createTHDDto.thdVoltageL3) / 3;
    }

    if (createTHDDto.thdCurrentL1 && createTHDDto.thdCurrentL2 && createTHDDto.thdCurrentL3) {
      thdCurrentAvg = (createTHDDto.thdCurrentL1 + createTHDDto.thdCurrentL2 + createTHDDto.thdCurrentL3) / 3;
    }

    const thd = this.thdRepository.create({
      ...createTHDDto,
      thdVoltageAvg,
      thdCurrentAvg,
    });

    return await this.thdRepository.save(thd);
  }

  async findAll(locationId?: string, startDate?: string, endDate?: string): Promise<THDMeasurement[]> {
    const where: any = {};

    if (locationId) {
      where.locationId = locationId;
    }

    if (startDate && endDate) {
      where.timestamp = Between(new Date(startDate), new Date(endDate));
    }

    return await this.thdRepository.find({
      where,
      relations: ['location'],
      order: { timestamp: 'DESC' },
      take: 1000,
    });
  }

  async findOne(id: string): Promise<THDMeasurement> {
    const thd = await this.thdRepository.findOne({
      where: { id },
      relations: ['location'],
    });

    if (!thd) {
      throw new NotFoundException('Medición THD no encontrada');
    }

    return thd;
  }

  async getLatestByLocation(locationId: string): Promise<THDMeasurement> {
    const thd = await this.thdRepository.findOne({
      where: { locationId },
      order: { timestamp: 'DESC' },
    });

    if (!thd) {
      throw new NotFoundException('No hay mediciones THD para esta ubicación');
    }

    return thd;
  }

  async getStatsByLocation(locationId: string, days: number = 7) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const measurements = await this.thdRepository.find({
      where: {
        locationId,
        timestamp: Between(startDate, new Date()),
      },
      order: { timestamp: 'ASC' },
    });

    if (measurements.length === 0) {
      return {
        avgThdVoltage: 0,
        avgThdCurrent: 0,
        maxThdVoltage: 0,
        maxThdCurrent: 0,
        count: 0,
        period: `${days} días`,
      };
    }

    // Calcular estadísticas
    const thdVoltages = measurements.map((m) => m.thdVoltage || m.thdVoltageAvg || 0);
    const thdCurrents = measurements.map((m) => m.thdCurrent || m.thdCurrentAvg || 0);

    const avgThdVoltage = thdVoltages.reduce((sum, val) => sum + val, 0) / thdVoltages.length;
    const avgThdCurrent = thdCurrents.reduce((sum, val) => sum + val, 0) / thdCurrents.length;
    const maxThdVoltage = Math.max(...thdVoltages);
    const maxThdCurrent = Math.max(...thdCurrents);

    return {
      avgThdVoltage: parseFloat(avgThdVoltage.toFixed(2)),
      avgThdCurrent: parseFloat(avgThdCurrent.toFixed(2)),
      maxThdVoltage: parseFloat(maxThdVoltage.toFixed(2)),
      maxThdCurrent: parseFloat(maxThdCurrent.toFixed(2)),
      count: measurements.length,
      period: `${days} días`,
      data: measurements,
    };
  }

  async remove(id: string): Promise<void> {
    const thd = await this.findOne(id);
    await this.thdRepository.remove(thd);
  }
}



