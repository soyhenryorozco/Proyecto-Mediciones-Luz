import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTHDDto {
  @ApiProperty({ example: 'uuid-de-ubicacion' })
  @IsUUID()
  @IsNotEmpty()
  locationId: string;

  // THD Voltaje por fase (%)
  @ApiProperty({ example: 2.5, required: false })
  @IsNumber()
  @IsOptional()
  thdVoltageL1?: number;

  @ApiProperty({ example: 2.3, required: false })
  @IsNumber()
  @IsOptional()
  thdVoltageL2?: number;

  @ApiProperty({ example: 2.7, required: false })
  @IsNumber()
  @IsOptional()
  thdVoltageL3?: number;

  // THD Corriente por fase (%)
  @ApiProperty({ example: 5.5, required: false })
  @IsNumber()
  @IsOptional()
  thdCurrentL1?: number;

  @ApiProperty({ example: 5.2, required: false })
  @IsNumber()
  @IsOptional()
  thdCurrentL2?: number;

  @ApiProperty({ example: 5.8, required: false })
  @IsNumber()
  @IsOptional()
  thdCurrentL3?: number;

  // Para monofásico
  @ApiProperty({ example: 2.5, required: false })
  @IsNumber()
  @IsOptional()
  thdVoltage?: number;

  @ApiProperty({ example: 5.5, required: false })
  @IsNumber()
  @IsOptional()
  thdCurrent?: number;

  @ApiProperty({ example: 'mqtt', required: false })
  @IsString()
  @IsOptional()
  source?: string;
}



