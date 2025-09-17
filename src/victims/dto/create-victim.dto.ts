import { IsString, IsOptional, IsEnum, IsISO8601, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum VictimStatus { CAPTURED='CAPTURED', TRANSFORMING='TRANSFORMING', RELEASED='RELEASED' }

export class CreateVictimDto {
  @ApiProperty({ example: 'Dev atrapado' })
  @IsString() @MaxLength(120) name!: string;

  @ApiProperty({ example: 'React, SQL' })
  @IsString() @MaxLength(300) skills!: string;

  @ApiProperty({ enum: VictimStatus, example: VictimStatus.CAPTURED })
  @IsEnum(VictimStatus) status!: VictimStatus;

  @ApiPropertyOptional({ example: '2025-09-10T10:00:00.000Z' })
  @IsOptional() @IsISO8601() lastSeen?: string;
}
