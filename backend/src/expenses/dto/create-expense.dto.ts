import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateExpenseDto {
  @ApiProperty({ example: 'uuid-de-ubicacion' })
  @IsUUID()
  @IsNotEmpty()
  locationId: string;

  @ApiProperty({ example: 350.5 })
  @IsNumber()
  @IsNotEmpty()
  energyConsumed: number;

  @ApiProperty({ example: 1.5 })
  @IsNumber()
  @IsNotEmpty()
  costPerKwh: number;

  @ApiProperty({ example: 525.75 })
  @IsNumber()
  @IsNotEmpty()
  totalCost: number;

  @ApiProperty({ example: 84.12, required: false })
  @IsNumber()
  @IsOptional()
  taxes?: number;

  @ApiProperty({ example: 50.0, required: false })
  @IsNumber()
  @IsOptional()
  additionalCharges?: number;

  @ApiProperty({ example: 659.87 })
  @IsNumber()
  @IsNotEmpty()
  finalAmount: number;

  @ApiProperty({ example: '2024-01-01' })
  @IsDateString()
  @IsNotEmpty()
  periodStart: string;

  @ApiProperty({ example: '2024-01-31' })
  @IsDateString()
  @IsNotEmpty()
  periodEnd: string;

  @ApiProperty({ enum: ['pending', 'paid', 'overdue'], default: 'pending' })
  @IsEnum(['pending', 'paid', 'overdue'])
  @IsOptional()
  status?: string;

  @ApiProperty({ example: 'Consumo del mes de enero', required: false })
  @IsString()
  @IsOptional()
  notes?: string;
}


