import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSkillDto, CreateSkillCategoryDto } from './dto/create-skill.dto';

@Injectable()
export class SkillsService {
  constructor(private prisma: PrismaService) {}

  // Categories
  findAllCategories() {
    return this.prisma.skillCategory.findMany({
      include: { skills: { where: { isVisible: true }, orderBy: { sortOrder: 'asc' } } },
      orderBy: { sortOrder: 'asc' },
    });
  }

  createCategory(dto: CreateSkillCategoryDto) {
    return this.prisma.skillCategory.create({ data: dto });
  }

  updateCategory(id: string, dto: Partial<CreateSkillCategoryDto>) {
    return this.prisma.skillCategory.update({ where: { id }, data: dto });
  }

  async deleteCategory(id: string) {
    return this.prisma.skillCategory.delete({ where: { id } });
  }

  // Skills
  findAll() {
    return this.prisma.skill.findMany({
      include: { category: true },
      orderBy: { sortOrder: 'asc' },
    });
  }

  create(dto: CreateSkillDto) {
    return this.prisma.skill.create({ data: dto, include: { category: true } });
  }

  update(id: string, dto: Partial<CreateSkillDto>) {
    return this.prisma.skill.update({ where: { id }, data: dto, include: { category: true } });
  }

  async remove(id: string) {
    const skill = await this.prisma.skill.findUnique({ where: { id } });
    if (!skill) throw new NotFoundException('Skill not found');
    return this.prisma.skill.delete({ where: { id } });
  }
}
