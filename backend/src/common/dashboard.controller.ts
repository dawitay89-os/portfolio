import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';
import { ActivityLogsService } from '../activity-logs/activity-logs.service';

@Controller('dashboard')
@UseGuards(JwtAuthGuard)
export class DashboardController {
  constructor(
    private prisma: PrismaService,
    private activityLogs: ActivityLogsService,
  ) {}

  @Get('stats')
  async getStats() {
    const [
      projects, skills, messages, posts,
      unreadMessages, featuredProjects,
    ] = await Promise.all([
      this.prisma.project.count(),
      this.prisma.skill.count(),
      this.prisma.contactMessage.count(),
      this.prisma.blogPost.count(),
      this.prisma.contactMessage.count({ where: { status: 'UNREAD' } }),
      this.prisma.project.count({ where: { featured: true } }),
    ]);

    return {
      projects,
      skills,
      messages,
      posts,
      unreadMessages,
      featuredProjects,
    };
  }

  @Get('activity')
  getActivity() {
    return this.activityLogs.findAll(20);
  }
}
