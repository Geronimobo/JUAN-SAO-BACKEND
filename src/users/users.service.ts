import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { Role } from '../common/roles.enum';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private readonly repo: Repository<User>) {}
  findByUsername(username: string) { return this.repo.findOne({ where: { username } }); }
  findById(id: string) { return this.repo.findOne({ where: { id } }); }
  async createUser(username: string, passwordHash: string, role: Role) {
    const u = this.repo.create({ username, passwordHash, role });
    return await this.repo.save(u);
  }
}
