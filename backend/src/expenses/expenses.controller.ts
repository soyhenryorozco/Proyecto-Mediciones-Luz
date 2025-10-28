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
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { Request } from 'express';

@ApiTags('Gastos')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear nuevo gasto' })
  create(@Body() createExpenseDto: CreateExpenseDto) {
    return this.expensesService.create(createExpenseDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener gastos del usuario' })
  @ApiQuery({ name: 'locationId', required: false })
  @ApiQuery({ name: 'status', required: false })
  findAll(@Req() req: Request, @Query('locationId') locationId?: string, @Query('status') status?: string) {
    const user = (req as any).user;
    console.log('💰 User making expenses request:', { id: user.userId, email: user.email, role: user.role });
    
    // Solo admin puede ver todos los gastos
    const userId = user.role === 'admin' ? undefined : user.userId;
    return this.expensesService.findAll(locationId, status, userId);
  }

  @Get('location/:locationId/total')
  @ApiOperation({ summary: 'Obtener total de gastos por ubicación' })
  async getTotalByLocation(@Param('locationId') locationId: string, @Req() req: Request) {
    const user = (req as any).user;
    
    // Verificar que el usuario tenga acceso a esta ubicación
    if (user.role !== 'admin') {
      // Verificar que la ubicación pertenezca al usuario
      const location = await this.expensesService.getLocationById(locationId);
      if (!location || location.userId !== user.userId) {
        throw new NotFoundException('Ubicación no encontrada');
      }
    }
    
    return this.expensesService.getTotalByLocation(locationId);
  }

  @Get('location/:locationId/monthly/:year')
  @ApiOperation({ summary: 'Obtener estadísticas mensuales por año' })
  getMonthlyStats(@Param('locationId') locationId: string, @Param('year') year: number) {
    return this.expensesService.getMonthlyStats(locationId, year);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener gasto por ID' })
  findOne(@Param('id') id: string) {
    return this.expensesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar gasto' })
  update(@Param('id') id: string, @Body() updateExpenseDto: UpdateExpenseDto) {
    return this.expensesService.update(id, updateExpenseDto);
  }

  @Patch(':id/status/:status')
  @ApiOperation({ summary: 'Actualizar estado del gasto' })
  updateStatus(@Param('id') id: string, @Param('status') status: string) {
    return this.expensesService.updateStatus(id, status);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar gasto' })
  remove(@Param('id') id: string) {
    return this.expensesService.remove(id);
  }
}


