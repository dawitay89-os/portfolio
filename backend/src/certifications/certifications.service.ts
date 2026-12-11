import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CertificationsService {
  constructor(private prisma: PrismaService) {}

  findAll() { return this.prisma.certification.findMany({ orderBy: { issueDate: 'desc' } }); }
  create(data: any) { return this.prisma.certification.create({ data }); }

  async update(id: string, data: any) {
    const item = await this.prisma.certification.findUnique({ where: { id } });
    if (!item) throw new NotFoundException();
    return this.prisma.certification.update({ where: { id }, data });
  }

  async remove(id: string) {
    const item = await this.prisma.certification.findUnique({ where: { id } });
    if (!item) throw new NotFoundException();
    return this.prisma.certification.delete({ where: { id } });
  }
}
