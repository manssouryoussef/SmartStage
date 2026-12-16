import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService], // permet aux autres modules d'injecter PrismaService
})
export class PrismaModule {}
