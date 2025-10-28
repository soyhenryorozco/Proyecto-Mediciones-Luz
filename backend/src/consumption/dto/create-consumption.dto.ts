import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateConsumptionDto {
  @ApiProperty({ example: 'uuid-de-ubicacion' })
  @IsUUID()
  @IsNotEmpty()
  locationId: string;

  // Monofásico
  @ApiProperty({ example: 220.5, required: false })
  @IsNumber()
  @IsOptional()
  voltage?: number;

  @ApiProperty({ example: 10.2, required: false })
  @IsNumber()
  @IsOptional()
  current?: number;

  @ApiProperty({ example: 2250.5, required: false })
  @IsNumber()
  @IsOptional()
  power?: number;

  @ApiProperty({ example: 150.75, required: false })
  @IsNumber()
  @IsOptional()
  energy?: number;

  @ApiProperty({ example: 0.95, required: false })
  @IsNumber()
  @IsOptional()
  powerFactor?: number;

  // Trifásico - Voltajes
  @ApiProperty({ example: 220.5, required: false })
  @IsNumber()
  @IsOptional()
  voltageL1?: number;

  @ApiProperty({ example: 221.2, required: false })
  @IsNumber()
  @IsOptional()
  voltageL2?: number;

  @ApiProperty({ example: 219.8, required: false })
  @IsNumber()
  @IsOptional()
  voltageL3?: number;

  // Trifásico - Corrientes
  @ApiProperty({ example: 15.5, required: false })
  @IsNumber()
  @IsOptional()
  currentL1?: number;

  @ApiProperty({ example: 16.2, required: false })
  @IsNumber()
  @IsOptional()
  currentL2?: number;

  @ApiProperty({ example: 14.8, required: false })
  @IsNumber()
  @IsOptional()
  currentL3?: number;

  // Trifásico - Potencias
  @ApiProperty({ example: 3415.75, required: false })
  @IsNumber()
  @IsOptional()
  powerL1?: number;

  @ApiProperty({ example: 3582.24, required: false })
  @IsNumber()
  @IsOptional()
  powerL2?: number;

  @ApiProperty({ example: 3253.04, required: false })
  @IsNumber()
  @IsOptional()
  powerL3?: number;

  @ApiProperty({ example: 10251.03, required: false })
  @IsNumber()
  @IsOptional()
  totalPower?: number;

  @ApiProperty({ example: 60, required: false })
  @IsNumber()
  @IsOptional()
  frequency?: number;

  @ApiProperty({ example: 'mqtt', required: false })
  @IsString()
  @IsOptional()
  source?: string;
}


