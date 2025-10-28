import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { TariffService } from './tariff.service';
import { CreateTariffDto } from './dto/create-tariff.dto';
import { UpdateTariffDto } from './dto/update-tariff.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Tarifas')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('tariffs')
export class TariffController {
  constructor(private readonly tariffService: TariffService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nueva tarifa' })
  create(@Body() createTariffDto: CreateTariffDto) {
    return this.tariffService.create(createTariffDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las tarifas' })
  findAll() {
    return this.tariffService.findAll();
  }

  @Get('active')
  @ApiOperation({ summary: 'Obtener tarifas activas' })
  findActive() {
    return this.tariffService.findActive();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener tarifa por ID' })
  findOne(@Param('id') id: string) {
    return this.tariffService.findOne(id);
  }

  @Get(':id/calculate')
  @ApiOperation({ summary: 'Calcular facturación con tarifa' })
  @ApiQuery({ name: 'energy', required: true, example: 350.5 })
  calculateBilling(@Param('id') id: string, @Query('energy') energy: number) {
    return this.tariffService.calculateBilling(id, energy);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar tarifa' })
  update(@Param('id') id: string, @Body() updateTariffDto: UpdateTariffDto) {
    return this.tariffService.update(id, updateTariffDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar tarifa' })
  remove(@Param('id') id: string) {
    return this.tariffService.remove(id);
  }
}



