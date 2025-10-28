import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsumptionService } from './consumption.service';
import { ConsumptionController } from './consumption.controller';
import { Consumption } from './entities/consumption.entity';
import { THDMeasurement } from './entities/thd.entity';
import { CO2Emission } from './entities/co2-emission.entity';
import { THDService } from './thd.service';
import { THDController } from './thd.controller';
import { CO2Service } from './co2.service';

@Module({
  imports: [TypeOrmModule.forFeature([Consumption, THDMeasurement, CO2Emission])],
  controllers: [ConsumptionController, THDController],
  providers: [ConsumptionService, THDService, CO2Service],
  exports: [ConsumptionService, THDService, CO2Service],
})
export class ConsumptionModule {}


