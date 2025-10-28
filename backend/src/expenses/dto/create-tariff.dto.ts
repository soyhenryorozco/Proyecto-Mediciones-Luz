import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsBoolean, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TariffType } from '../entities/tariff.entity';

export class CreateTariffDto {
  @ApiProperty({ example: 'Tarifa BT1 Residencial' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ enum: TariffType, example: TariffType.BT1 })
  @IsEnum(TariffType)
  @IsNotEmpty()
  type: TariffType;

  @ApiProperty({ example: 1.50 })
  @IsNumber()
  @IsNotEmpty()
  pricePerKwh: number;

  @ApiProperty({ example: 50.00, required: false })
  @IsNumber()
  @IsOptional()
  fixedCharge?: number;

  @ApiProperty({ example: 16.00, required: false })
  @IsNumber()
  @IsOptional()
  taxRate?: number;

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiProperty({ example: 'Tarifa aplicable para uso residencial', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: '2024-01-01', required: false })
  @IsDateString()
  @IsOptional()
  applicableFrom?: string;

  @ApiProperty({ example: '2024-12-31', required: false })
  @IsDateString()
  @IsOptional()
  applicableTo?: string;
}



