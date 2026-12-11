import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EducationService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.education.findMany({ orderBy: [{ sortOrder: 'asc' }, { startDate: 'desc' }] });
  }

  findOne(id: string) {
    return this.prisma.education.findUnique({ where: { id } });
  }

  create(data: any) {
    return this.prisma.education.create({ data });
  }

  async update(id: string, data: any) {
    const item = await this.prisma.education.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Education record not found');
    return this.prisma.education.update({ where: { id }, data });
  }

  async remove(id: string) {
    const item = await this.prisma.education.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Education record not found');
    return this.prisma.education.delete({ where: { id } });
  }
}
