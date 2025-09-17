import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Reward } from './reward.entity';
import { CreateRewardDto } from './dto/create-reward.dto';

@Injectable()
export class RewardsService {
  constructor(@InjectRepository(Reward) private readonly repo: Repository<Reward>) {}
  create(dto: CreateRewardDto) { return this.repo.save(this.repo.create(dto)); }
  findAll() { return this.repo.find({ order: { createdAt: 'DESC' } }); }
}
