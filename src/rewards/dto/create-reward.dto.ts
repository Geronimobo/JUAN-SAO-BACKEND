import { IsString, IsOptional, MaxLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRewardDto {
  @ApiProperty({ example: "Gold Badge" })
  @IsString() @MaxLength(120) title!: string;

  @ApiPropertyOptional({ example: "Otorgada por 10 capturas" })
  @IsOptional() @IsString() @MaxLength(500) description?: string;
}
