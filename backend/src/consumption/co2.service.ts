import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { CO2Emission } from './entities/co2-emission.entity';
import { Consumption } from './entities/consumption.entity';

@Injectable()
export class CO2Service {
  constructor(
    @InjectRepository(CO2Emission)
    private co2Repository: Repository<CO2Emission>,
    @InjectRepository(Consumption)
    private consumptionRepository: Repository<Consumption>,
  ) {}

  async calculateAndSave(locationId: string, periodStart: Date, periodEnd: Date, period: string = 'monthly'): Promise<CO2Emission> {
    // Obtener el consumo total del período
    const consumptions = await this.consumptionRepository.find({
      where: {
        locationId,
        timestamp: Between(periodStart, periodEnd),
      },
    });

    // Calcular energía total consumida
    const totalEnergy = consumptions.reduce((sum, c) => {
      return sum + (c.energy || 0);
    }, 0);

    // Factor de emisión de CO2 (0.5 kgCO2/kWh según el cliente)
    const co2Factor = 0.5;
    const co2Emission = totalEnergy * co2Factor;

    const emission = this.co2Repository.create({
      locationId,
      energyConsumed: parseFloat(totalEnergy.toFixed(2)),
      co2Factor,
      co2Emission: parseFloat(co2Emission.toFixed(2)),
      period,
      periodStart,
      periodEnd,
    });

    return await this.co2Repository.save(emission);
  }

  async getByLocation(locationId: string): Promise<CO2Emission[]> {
    return await this.co2Repository.find({
      where: { locationId },
      order: { timestamp: 'DESC' },
      take: 12, // Últimos 12 meses
    });
  }

  async getTotalByLocation(locationId: string): Promise<number> {
    const emissions = await this.co2Repository.find({
      where: { locationId },
    });

    return emissions.reduce((sum, e) => sum + parseFloat(e.co2Emission.toString()), 0);
  }

  async getCurrentMonthEmissions(locationId: string): Promise<number> {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const consumptions = await this.consumptionRepository.find({
      where: {
        locationId,
        timestamp: Between(startOfMonth, endOfMonth),
      },
    });

    const totalEnergy = consumptions.reduce((sum, c) => sum + (c.energy || 0), 0);
    return parseFloat((totalEnergy * 0.5).toFixed(2));
  }

  async getAllLocationsTotal(): Promise<number> {
    const emissions = await this.co2Repository.find();
    return emissions.reduce((sum, e) => sum + parseFloat(e.co2Emission.toString()), 0);
  }
}



