import { IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin1' })
  @IsString() @MinLength(3) @MaxLength(50)
  username!: string;

  @ApiProperty({ example: '1234' })
  @IsString() @MinLength(3) @MaxLength(100)
  password!: string;
}
