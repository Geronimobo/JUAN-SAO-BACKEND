import { Controller, Post, Get, Body } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { FeedbackService } from './feedback.service';
import { CreateFeedbackDto } from './dto/create-feedback.dto';

@ApiTags('feedback')
@Controller('feedback')
export class FeedbackController {
  constructor(private readonly service: FeedbackService) {}
  @Post() create(@Body() dto: CreateFeedbackDto) { return this.service.create(dto); }
  @Get() findAll() { return this.service.findAll(); }
}
