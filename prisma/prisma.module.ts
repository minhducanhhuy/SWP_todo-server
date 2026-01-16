import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // <--- Bắt buộc phải có dòng này để các module khác dùng được
})
export class PrismaModule {}
