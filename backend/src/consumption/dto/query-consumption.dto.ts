import { IsOptional, IsDateString, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class QueryConsumptionDto {
  @ApiProperty({ required: false })
  @IsUUID()
  @IsOptional()
  locationId?: string;

  @ApiProperty({ required: false, example: '2024-01-01T00:00:00.000Z' })
  @IsDateString()
  @IsOptional()
  startDate?: string;

  @ApiProperty({ required: false, example: '2024-12-31T23:59:59.999Z' })
  @IsDateString()
  @IsOptional()
  endDate?: string;
}


