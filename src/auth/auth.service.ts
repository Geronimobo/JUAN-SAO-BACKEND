import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { Role } from '../common/roles.enum';

@Injectable()
export class AuthService {
  constructor(private users: UsersService, private jwt: JwtService) {}

  async validateUser(username: string, password: string) {
    const user = await this.users.findByUsername(username);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException('Invalid credentials');
    return user;
  }

  async login(username: string, password: string) {
    const user = await this.validateUser(username, password);
    const payload = { sub: user.id, username: user.username, role: user.role };
    return { access_token: await this.jwt.signAsync(payload) };
  }

  async seed() {
    const existingAdmin = await this.users.findByUsername('admin1');
    if (existingAdmin) return { message: 'Already seeded' };
    const hash = await bcrypt.hash('1234', 10);
    await this.users.createUser('admin1', hash, Role.ADMIN);
    await this.users.createUser('member1', hash, Role.MEMBER);
    await this.users.createUser('dev1', hash, Role.DEVELOPER);
    return { message: 'Seeded admin1/member1/dev1 with password 1234' };
  }
}
