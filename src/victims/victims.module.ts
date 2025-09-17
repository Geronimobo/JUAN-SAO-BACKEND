import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Victim } from './victim.entity';
import { VictimsService } from './victims.service';
import { VictimsController } from './victims.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Victim])],
  providers: [VictimsService],
  controllers: [VictimsController]
})
export class VictimsModule {}
