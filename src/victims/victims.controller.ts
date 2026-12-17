import { Body, Controller, Delete, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { VictimsService } from './victims.service';
import { CreateVictimDto } from './dto/create-victim.dto';
import { UpdateVictimDto } from './dto/update-victim.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { Role } from '../common/roles.enum';

@ApiTags('victims')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('victims')
export class VictimsController {
  constructor(private readonly service: VictimsService) {}

  @Roles(Role.MEMBER, Role.ADMIN)
  @Post() create(@Body() dto: CreateVictimDto, @Req() req: any) { return this.service.create(dto, req.user); }

  @Roles(Role.ADMIN)
  @Get() findAll() { return this.service.findAll(); }

  @Roles(Role.MEMBER)
  @Get('mine') findMine(@Req() req: any) { return this.service.findMine(req.user.id); }

  @Roles(Role.ADMIN, Role.MEMBER, Role.DEVELOPER)
  @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }

  @Roles(Role.ADMIN, Role.MEMBER)
  @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateVictimDto) { return this.service.update(id, dto); }

  @Roles(Role.ADMIN)
  @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}
