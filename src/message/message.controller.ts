import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { MessageService } from './message.service';
import { MessageDto } from './dto/message.dto';

@Controller('message')
export class MessageController {
  constructor(private readonly messageService: MessageService) {}
  @Get()
  getMessage() {
    return this.messageService.getMessage();
  }

  @Post()
  create(@Body() body: MessageDto) {
    return this.messageService.create(body);
  }

  @Get(':id')
  getOne(@Param('id') id: number) {
    return this.messageService.getOne(id);
  }
}
