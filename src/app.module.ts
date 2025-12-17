import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MessageModule } from './message/message.module';
import { PowerService } from './power/power.service';
import { PowerModule } from './power/power.module';
import { CpuModule } from './cpu/cpu.module';
import { DiskModule } from './disk/disk.module';
import { CompterModule } from './compter/compter.module';
import { ComputerModule } from './computer/computer.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'Roshik9841@!',
      database: 'postgres',
      autoLoadEntities: true,
      synchronize: true,
    }),
    MessageModule,
    PowerModule,
    CpuModule,
    DiskModule,
    CompterModule,
    ComputerModule,
  ],
  controllers: [AppController],
  providers: [AppService, PowerService],
})
export class AppModule {}
