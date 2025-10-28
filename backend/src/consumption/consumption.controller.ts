import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Query,
  Req,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ConsumptionService } from './consumption.service';
import { CreateConsumptionDto } from './dto/create-consumption.dto';
import { QueryConsumptionDto } from './dto/query-consumption.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Request } from 'express';

@ApiTags('Consumo')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('consumption')
export class ConsumptionController {
  constructor(private readonly consumptionService: ConsumptionService) {}

  @Post()
  @ApiOperation({ summary: 'Crear registro de consumo' })
  create(@Body() createConsumptionDto: CreateConsumptionDto) {
    return this.consumptionService.create(createConsumptionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener registros de consumo con filtros' })
  findAll(@Query() query: QueryConsumptionDto, @Req() req: Request) {
    const user = (req as any).user;
    // Solo admin puede ver todos los consumos
    const userId = user.role === 'admin' ? undefined : user.userId;
    return this.consumptionService.findAll(query, userId);
  }

  @Get('location/:locationId/latest')
  @ApiOperation({ summary: 'Obtener último registro de consumo de una ubicación' })
  getLatest(@Param('locationId') locationId: string) {
    return this.consumptionService.getLatestByLocation(locationId);
  }

  @Get('location/:locationId/stats')
  @ApiOperation({ summary: 'Obtener estadísticas de consumo de una ubicación' })
  @ApiQuery({ name: 'days', required: false, example: 7 })
  getStats(@Param('locationId') locationId: string, @Query('days') days?: number) {
    return this.consumptionService.getStatsByLocation(locationId, days || 7);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener registro de consumo por ID' })
  findOne(@Param('id') id: string) {
    return this.consumptionService.findOne(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar registro de consumo' })
  remove(@Param('id') id: string) {
    return this.consumptionService.remove(id);
  }
}


