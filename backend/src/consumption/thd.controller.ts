import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { THDService } from './thd.service';
import { CreateTHDDto } from './dto/create-thd.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('THD - Distorsión Armónica')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('thd')
export class THDController {
  constructor(private readonly thdService: THDService) {}

  @Post()
  @ApiOperation({ summary: 'Crear medición THD' })
  create(@Body() createTHDDto: CreateTHDDto) {
    return this.thdService.create(createTHDDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener mediciones THD con filtros' })
  @ApiQuery({ name: 'locationId', required: false })
  @ApiQuery({ name: 'startDate', required: false })
  @ApiQuery({ name: 'endDate', required: false })
  findAll(
    @Query('locationId') locationId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.thdService.findAll(locationId, startDate, endDate);
  }

  @Get('location/:locationId/latest')
  @ApiOperation({ summary: 'Obtener última medición THD de una ubicación' })
  getLatest(@Param('locationId') locationId: string) {
    return this.thdService.getLatestByLocation(locationId);
  }

  @Get('location/:locationId/stats')
  @ApiOperation({ summary: 'Obtener estadísticas THD de una ubicación' })
  @ApiQuery({ name: 'days', required: false, example: 7 })
  getStats(@Param('locationId') locationId: string, @Query('days') days?: number) {
    return this.thdService.getStatsByLocation(locationId, days || 7);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener medición THD por ID' })
  findOne(@Param('id') id: string) {
    return this.thdService.findOne(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar medición THD' })
  remove(@Param('id') id: string) {
    return this.thdService.remove(id);
  }
}



