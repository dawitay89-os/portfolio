import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SocialLinksService {
  constructor(private prisma: PrismaService) {}

  findAll(activeOnly = false) {
    return this.prisma.socialLink.findMany({
      where: activeOnly ? { isActive: true } : {},
      orderBy: { sortOrder: 'asc' },
    });
  }

  create(data: any) { return this.prisma.socialLink.create({ data }); }

  async update(id: string, data: any) {
    const item = await this.prisma.socialLink.findUnique({ where: { id } });
    if (!item) throw new NotFoundException();
    return this.prisma.socialLink.update({ where: { id }, data });
  }

  async remove(id: string) {
    const item = await this.prisma.socialLink.findUnique({ where: { id } });
    if (!item) throw new NotFoundException();
    return this.prisma.socialLink.delete({ where: { id } });
  }
}
