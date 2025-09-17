import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Victim } from '../victims/victim.entity';
import { LeaderboardController } from './leaderboard.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Victim])],
  controllers: [LeaderboardController]
})
export class LeaderboardModule {}
