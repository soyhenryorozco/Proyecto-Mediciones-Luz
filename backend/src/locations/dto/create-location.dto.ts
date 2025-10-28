import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLocationDto {
  @ApiProperty({ example: 'Casa Principal' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Av. Reforma 123, Col. Centro' })
  @IsString()
  @IsNotEmpty()
  address: string;

  @ApiProperty({ example: 'Ciudad de México', required: false })
  @IsString()
  @IsOptional()
  city?: string;

  @ApiProperty({ example: 'CDMX', required: false })
  @IsString()
  @IsOptional()
  state?: string;

  @ApiProperty({ example: 'México', required: false })
  @IsString()
  @IsOptional()
  country?: string;

  @ApiProperty({ example: '06000', required: false })
  @IsString()
  @IsOptional()
  postalCode?: string;

  @ApiProperty({ example: 19.4326, required: false })
  @IsNumber()
  @IsOptional()
  latitude?: number;

  @ApiProperty({ example: -99.1332, required: false })
  @IsNumber()
  @IsOptional()
  longitude?: number;

  @ApiProperty({ example: 'MED-001-2024', required: false })
  @IsString()
  @IsOptional()
  meterSerialNumber?: string;

  @ApiProperty({ enum: ['monofasico', 'trifasico'], example: 'monofasico' })
  @IsEnum(['monofasico', 'trifasico'])
  @IsNotEmpty()
  meterType: string;

  @ApiProperty({ example: 'Medidor principal de la casa', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 'uuid-del-usuario', required: false })
  @IsUUID()
  @IsOptional()
  userId?: string;
}


