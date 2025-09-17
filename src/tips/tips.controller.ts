import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('tips')
@Controller('tips')
export class TipsController {
  @Get()
  getTips() {
    return [
      'Avoid dark meetups titled "Bayesian Bonanza".',
      'If a stranger mentions NumPy three times in a row, run.',
      'Touch grass. Remain a happy developer.'
    ];
  }
}
