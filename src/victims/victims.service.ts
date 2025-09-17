import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Victim } from './victim.entity';
import { CreateVictimDto } from './dto/create-victim.dto';
import { UpdateVictimDto } from './dto/update-victim.dto';

@Injectable()
export class VictimsService {
  constructor(@InjectRepository(Victim) private readonly repo: Repository<Victim>) {}

  async create(dto: CreateVictimDto, user: { id: string }) {
    const v = this.repo.create({
      name: dto.name, skills: dto.skills, status: dto.status,
      lastSeen: dto.lastSeen ? new Date(dto.lastSeen) : null,
      capturedBy: { id: user.id } as any
    });
    return await this.repo.save(v);
  }

  async findAll() { return await this.repo.find({ order: { createdAt: 'DESC' } }); }

  async findMine(userId: string) {
    return await this.repo.find({ where: { capturedBy: { id: userId } }, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string) {
    const v = await this.repo.findOne({ where: { id } });
    if (!v) throw new NotFoundException('Victim not found');
    return v;
  }

  async update(id: string, dto: UpdateVictimDto) {
    const v = await this.findOne(id);
    if (dto.status) v.status = dto.status;
    if (dto.lastSeen !== undefined) v.lastSeen = dto.lastSeen ? new Date(dto.lastSeen) : null;
    return await this.repo.save(v);
  }

  async remove(id: string) {
    const v = await this.findOne(id);
    await this.repo.remove(v);
  }
}
