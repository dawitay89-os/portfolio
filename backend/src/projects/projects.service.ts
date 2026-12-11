import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UploadService } from '../upload/upload.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

@Injectable()
export class ProjectsService {
  constructor(
    private prisma: PrismaService,
    private uploadService: UploadService,
  ) {}

  async findAll(query?: { category?: string; tech?: string; featured?: boolean; published?: boolean }) {
    const where: any = {};
    if (query?.category) where.category = query.category;
    if (query?.featured !== undefined) where.featured = query.featured;
    if (query?.published !== undefined) where.published = query.published;
    if (query?.tech) where.technologies = { has: query.tech };

    return this.prisma.project.findMany({
      where,
      include: { images: { orderBy: { sortOrder: 'asc' } } },
      orderBy: [{ featured: 'desc' }, { sortOrder: 'asc' }, { createdAt: 'desc' }],
    });
  }

  async findPublished(query?: { category?: string; tech?: string }) {
    return this.findAll({ ...query, published: true });
  }

  async findOne(id: string) {
    const project = await this.prisma.project.findUnique({
      where: { id },
      include: { images: { orderBy: { sortOrder: 'asc' } } },
    });
    if (!project) throw new NotFoundException('Project not found');
    return project;
  }

  async findBySlug(slug: string) {
    const project = await this.prisma.project.findUnique({
      where: { slug },
      include: { images: { orderBy: { sortOrder: 'asc' } } },
    });
    if (!project) throw new NotFoundException('Project not found');
    // Increment view count
    await this.prisma.project.update({ where: { id: project.id }, data: { views: { increment: 1 } } });
    return project;
  }

  async create(dto: CreateProjectDto) {
    let slug = slugify(dto.title);
    // Ensure unique slug
    const existing = await this.prisma.project.findUnique({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now()}`;

    return this.prisma.project.create({
      data: { ...dto, slug } as any,
      include: { images: true },
    });
  }

  async update(id: string, dto: UpdateProjectDto) {
    await this.findOne(id);
    return this.prisma.project.update({
      where: { id },
      data: dto as any,
      include: { images: true },
    });
  }

  async remove(id: string) {
    const project = await this.findOne(id);
    // Delete Cloudinary thumbnail
    if (project.thumbnailId) {
      await this.uploadService.deleteFile(project.thumbnailId);
    }
    return this.prisma.project.delete({ where: { id } });
  }

  async uploadThumbnail(id: string, file: Express.Multer.File) {
    const project = await this.findOne(id);
    if (project.thumbnailId) {
      await this.uploadService.deleteFile(project.thumbnailId);
    }
    const { url, publicId } = await this.uploadService.uploadImage(file, 'portfolio/projects');
    return this.prisma.project.update({
      where: { id },
      data: { thumbnail: url, thumbnailId: publicId },
    });
  }

  async addImage(id: string, file: Express.Multer.File) {
    await this.findOne(id);
    const { url, publicId } = await this.uploadService.uploadImage(file, 'portfolio/projects');
    return this.prisma.projectImage.create({
      data: { projectId: id, url, publicId },
    });
  }

  async removeImage(imageId: string) {
    const image = await this.prisma.projectImage.findUnique({ where: { id: imageId } });
    if (!image) throw new NotFoundException('Image not found');
    if (image.publicId) await this.uploadService.deleteFile(image.publicId);
    return this.prisma.projectImage.delete({ where: { id: imageId } });
  }

  async getStats() {
    const [total, featured, inProgress, completed] = await Promise.all([
      this.prisma.project.count(),
      this.prisma.project.count({ where: { featured: true } }),
      this.prisma.project.count({ where: { status: 'IN_PROGRESS' } }),
      this.prisma.project.count({ where: { status: 'COMPLETED' } }),
    ]);
    return { total, featured, inProgress, completed };
  }
}
