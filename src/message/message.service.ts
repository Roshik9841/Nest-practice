import { Injectable, NotFoundException } from '@nestjs/common';
import { Message } from './message.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MessageDto } from './dto/message.dto';
@Injectable()
export class MessageService {
  constructor(
    @InjectRepository(Message)
    private messageRepository: Repository<Message>,
  ) {}
  async getMessage(): Promise<Message[]> {
    const users = await this.messageRepository.find();
    if (!users) {
      throw new NotFoundException('No messages found');
    }
    return users;
  }
  create(body: MessageDto) {
    const newMessage = this.messageRepository.create(body);
    return this.messageRepository.save(newMessage);
  }

  async getOne(id: number): Promise<Message | null> {
    const user = await this.messageRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}
