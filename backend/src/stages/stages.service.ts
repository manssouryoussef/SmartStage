import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStageDto } from './dto/create-stage.dto';
import { UpdateStageDto } from './dto/update-stage.dto';

@Injectable()
export class StagesService {
  // Injection de dependances : NestJS fournit PrismaService automatiquement
  constructor(private readonly prisma: PrismaService) {}

  // Liste de toutes les offres
  findAll() {
    return this.prisma.stage.findMany({ orderBy: { id: 'asc' } });
  }

  // Une offre par identifiant (404 si introuvable)
  async findOne(id: number) {
    const stage = await this.prisma.stage.findUnique({ where: { id } });
    if (!stage) {
      throw new NotFoundException(`Stage ${id} introuvable`);
    }
    return stage;
  }

  // Filtrage par ville
  findByVille(ville: string) {
    return this.prisma.stage.findMany({
      where: { ville },
      orderBy: { id: 'asc' },
    });
  }

  // Ajout
  create(dto: CreateStageDto) {
    return this.prisma.stage.create({ data: dto });
  }

  // Modification (verifie d'abord que l'offre existe)
  async update(id: number, dto: UpdateStageDto) {
    await this.findOne(id);
    return this.prisma.stage.update({ where: { id }, data: dto });
  }

  // Suppression (verifie d'abord que l'offre existe)
  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.stage.delete({ where: { id } });
  }
}
