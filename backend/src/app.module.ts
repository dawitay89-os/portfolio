import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { MulterModule } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';

import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UploadModule } from './upload/upload.module';
import { ProfileModule } from './profile/profile.module';
import { ProjectsModule } from './projects/projects.module';
import { SkillsModule } from './skills/skills.module';
import { EducationModule } from './education/education.module';
import { ExperienceModule } from './experience/experience.module';
import { CertificationsModule } from './certifications/certifications.module';
import { SocialLinksModule } from './social-links/social-links.module';
import { ResumeModule } from './resume/resume.module';
import { ContactModule } from './contact/contact.module';
import { BlogModule } from './blog/blog.module';
import { SettingsModule } from './settings/settings.module';
import { ActivityLogsModule } from './activity-logs/activity-logs.module';
import { DashboardController } from './common/dashboard.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    ThrottlerModule.forRoot([{
      ttl: 60000,  // 1 minute
      limit: 100,  // 100 req per minute globally
    }]),

    MulterModule.register({
      storage: memoryStorage(),
    }),

    PrismaModule,
    AuthModule,
    UploadModule,
    ProfileModule,
    ProjectsModule,
    SkillsModule,
    EducationModule,
    ExperienceModule,
    CertificationsModule,
    SocialLinksModule,
    ResumeModule,
    ContactModule,
    BlogModule,
    SettingsModule,
    ActivityLogsModule,
  ],
  controllers: [DashboardController],
})
export class AppModule { }
