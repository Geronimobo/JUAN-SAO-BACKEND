import { PartialType } from '@nestjs/mapped-types';
import { CreateVictimDto, VictimStatus } from './create-victim.dto';
import { IsOptional, IsISO8601, IsEnum } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateVictimDto extends PartialType(CreateVictimDto) {
  @ApiPropertyOptional({ enum: VictimStatus })
  @IsOptional() @IsEnum(VictimStatus) status?: VictimStatus;

  @ApiPropertyOptional({ example: '2025-09-10T10:00:00.000Z' })
  @IsOptional() @IsISO8601() lastSeen?: string;
}
