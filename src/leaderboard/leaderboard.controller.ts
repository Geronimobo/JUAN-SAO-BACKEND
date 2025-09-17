import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Victim } from '../victims/victim.entity';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { Role } from '../common/roles.enum';

@ApiTags('leaderboard')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('leaderboard')
export class LeaderboardController {
  constructor(@InjectRepository(Victim) private readonly repo: Repository<Victim>) {}
  @Roles(Role.ADMIN)
  @Get()
  async getBoard() {
    const rows = await this.repo.createQueryBuilder('v')
      .leftJoin('v.capturedBy', 'u')
      .select('u.username', 'username')
      .addSelect('COUNT(v.id)', 'captures')
      .groupBy('u.username')
      .orderBy('captures', 'DESC')
      .getRawMany();
    return rows.map(r => ({ username: r.username, captures: Number(r.captures) }));
  }
}
