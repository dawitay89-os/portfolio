import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActivityLogsService {
  constructor(private prisma: PrismaService) {}

  log(adminId: string, action: string, entity: string, entityId?: string, description?: string, ipAddress?: string) {
    return this.prisma.activityLog.create({
      data: { adminId, action, entity, entityId, description, ipAddress },
    });
  }

  findAll(limit = 50) {
    return this.prisma.activityLog.findMany({
      include: { admin: { select: { name: true, email: true, avatar: true } } },
      orderBy: { createdAt: 'desc' },
      take: limit,
    });
  }
}
