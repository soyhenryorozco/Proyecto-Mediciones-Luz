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
  Req,
  NotFoundException,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Request } from 'express';

@ApiTags('Ubicaciones')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('locations')
export class LocationsController {
  constructor(private readonly locationsService: LocationsService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nueva ubicación' })
  create(@Body() createLocationDto: CreateLocationDto, @Req() req: Request) {
    // Asignar el userId del usuario autenticado
    const userId = (req as any).user.userId;
    console.log('🏠 Creating location for user:', userId);
    return this.locationsService.create({
      ...createLocationDto,
      userId,
    });
  }

  @Get()
  @ApiOperation({ summary: 'Obtener ubicaciones del usuario' })
  findAll(@Req() req: Request) {
    const user = (req as any).user;
    console.log('🔍 User making request:', { id: user.userId, email: user.email, role: user.role });
    
    // Solo admin puede ver todas las ubicaciones
    if (user.role === 'admin') {
      console.log('👑 Admin access - returning all locations');
      return this.locationsService.findAll();
    }
    // Usuarios normales solo ven sus ubicaciones
    console.log('👤 User access - filtering by userId:', user.userId);
    return this.locationsService.findAll(user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener ubicación por ID' })
  async findOne(@Param('id') id: string, @Req() req: Request) {
    const user = (req as any).user;
    const location = await this.locationsService.findOne(id);
    
    // Solo admin o el propietario puede ver la ubicación
    if (user.role !== 'admin' && location.userId !== user.userId) {
      throw new NotFoundException('Ubicación no encontrada');
    }
    
    return location;
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar ubicación' })
  async update(@Param('id') id: string, @Body() updateLocationDto: UpdateLocationDto, @Req() req: Request) {
    const user = (req as any).user;
    const location = await this.locationsService.findOne(id);
    
    // Solo admin o el propietario puede actualizar la ubicación
    if (user.role !== 'admin' && location.userId !== user.userId) {
      throw new NotFoundException('Ubicación no encontrada');
    }
    
    return this.locationsService.update(id, updateLocationDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar ubicación' })
  async remove(@Param('id') id: string, @Req() req: Request) {
    const user = (req as any).user;
    const location = await this.locationsService.findOne(id);
    
    // Solo admin o el propietario puede eliminar la ubicación
    if (user.role !== 'admin' && location.userId !== user.userId) {
      throw new NotFoundException('Ubicación no encontrada');
    }
    
    return this.locationsService.remove(id);
  }

  @Patch(':id/toggle-active')
  @ApiOperation({ summary: 'Activar/Desactivar ubicación' })
  async toggleActive(@Param('id') id: string, @Req() req: Request) {
    const user = (req as any).user;
    const location = await this.locationsService.findOne(id);
    
    // Solo admin o el propietario puede activar/desactivar la ubicación
    if (user.role !== 'admin' && location.userId !== user.userId) {
      throw new NotFoundException('Ubicación no encontrada');
    }
    
    return this.locationsService.toggleActive(id);
  }
}


