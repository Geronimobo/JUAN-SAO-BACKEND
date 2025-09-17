import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Feedback } from './feedback.entity';
import { CreateFeedbackDto } from './dto/create-feedback.dto';

@Injectable()
export class FeedbackService {
  constructor(@InjectRepository(Feedback) private readonly repo: Repository<Feedback>) {}
  async create(dto: CreateFeedbackDto) { return this.repo.save(this.repo.create(dto)); }
  async findAll() { return this.repo.find({ order: { createdAt: 'DESC' } }); }
}
