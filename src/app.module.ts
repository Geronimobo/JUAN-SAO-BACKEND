import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { VictimsModule } from './victims/victims.module';
import { FeedbackModule } from './feedback/feedback.module';
import { TipsModule } from './tips/tips.module';
import { RewardsModule } from './rewards/rewards.module';
import { LeaderboardModule } from './leaderboard/leaderboard.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5433', 10),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'postgres',
      database: process.env.DB_NAME || 'juansao',
      autoLoadEntities: true,
      synchronize: true
    }),
    UsersModule,
    AuthModule,
    VictimsModule,
    FeedbackModule,
    TipsModule,
    RewardsModule,
    LeaderboardModule
  ]
})
export class AppModule {}
