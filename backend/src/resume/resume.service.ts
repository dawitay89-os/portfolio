import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UploadService } from '../upload/upload.service';

@Injectable()
export class ResumeService {
  constructor(
    private prisma: PrismaService,
    private uploadService: UploadService,
  ) {}

  async getActive() {
    const resume = await this.prisma.resume.findFirst({ where: { isActive: true }, orderBy: { createdAt: 'desc' } });
    if (!resume) throw new NotFoundException('No active resume found');
    return resume;
  }

  findAll() {
    return this.prisma.resume.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async upload(file: Express.Multer.File) {
    const { url, publicId } = await this.uploadService.uploadPDF(file, 'portfolio/resumes');

    // Deactivate all existing
    await this.prisma.resume.updateMany({ data: { isActive: false } });

    const count = await this.prisma.resume.count();
    return this.prisma.resume.create({
      data: {
        filename: file.originalname,
        url,
        publicId,
        size: file.size,
        isActive: true,
        version: count + 1,
      },
    });
  }

  async setActive(id: string) {
    const resume = await this.prisma.resume.findUnique({ where: { id } });
    if (!resume) throw new NotFoundException();
    await this.prisma.resume.updateMany({ data: { isActive: false } });
    return this.prisma.resume.update({ where: { id }, data: { isActive: true } });
  }

  async remove(id: string) {
    const resume = await this.prisma.resume.findUnique({ where: { id } });
    if (!resume) throw new NotFoundException();
    if (resume.publicId) await this.uploadService.deleteFile(resume.publicId, 'raw');
    return this.prisma.resume.delete({ where: { id } });
  }
}
