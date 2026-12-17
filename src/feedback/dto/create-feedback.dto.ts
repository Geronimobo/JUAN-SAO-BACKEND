import { IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFeedbackDto {
  @ApiProperty({ example: "Vi un sospechoso cerca del laboratorio", minLength: 3, maxLength: 5000 })
  @IsString() @MinLength(3) @MaxLength(5000)
  message!: string;
}
