import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SettingsService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    const settings = await this.prisma.websiteSetting.findMany();
    // Convert to key-value map
    return settings.reduce((acc, s) => {
      acc[s.key] = s.type === 'json' ? JSON.parse(s.value) :
                   s.type === 'boolean' ? s.value === 'true' :
                   s.type === 'number' ? Number(s.value) : s.value;
      return acc;
    }, {} as Record<string, any>);
  }

  async get(key: string) {
    return this.prisma.websiteSetting.findUnique({ where: { key } });
  }

  async set(key: string, value: any, type = 'string', group = 'general', description?: string) {
    const stringValue = typeof value === 'object' ? JSON.stringify(value) : String(value);
    return this.prisma.websiteSetting.upsert({
      where: { key },
      create: { key, value: stringValue, type, group, description },
      update: { value: stringValue },
    });
  }

  async bulkUpdate(settings: Array<{ key: string; value: any }>) {
    const updates = settings.map(s =>
      this.set(s.key, s.value)
    );
    return Promise.all(updates);
  }
}
