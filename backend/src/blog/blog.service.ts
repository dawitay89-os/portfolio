import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UploadService } from '../upload/upload.service';

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function readTime(content: string): number {
  const words = content.split(/\s+/).length;
  return Math.ceil(words / 200);
}

@Injectable()
export class BlogService {
  constructor(
    private prisma: PrismaService,
    private uploadService: UploadService,
  ) {}

  findAll(publishedOnly = false) {
    return this.prisma.blogPost.findMany({
      where: publishedOnly ? { published: true } : {},
      orderBy: [{ featured: 'desc' }, { publishedAt: 'desc' }, { createdAt: 'desc' }],
    });
  }

  async findBySlug(slug: string) {
    const post = await this.prisma.blogPost.findUnique({ where: { slug } });
    if (!post) throw new NotFoundException('Post not found');
    await this.prisma.blogPost.update({ where: { id: post.id }, data: { views: { increment: 1 } } });
    return post;
  }

  async findOne(id: string) {
    const post = await this.prisma.blogPost.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async create(data: any) {
    let slug = slugify(data.title);
    const existing = await this.prisma.blogPost.findUnique({ where: { slug } });
    if (existing) slug = `${slug}-${Date.now()}`;

    return this.prisma.blogPost.create({
      data: {
        ...data,
        slug,
        readTime: readTime(data.content || ''),
        publishedAt: data.published ? new Date() : null,
      },
    });
  }

  async update(id: string, data: any) {
    await this.findOne(id);
    const updateData: any = { ...data };
    if (data.content) updateData.readTime = readTime(data.content);
    if (data.published && !updateData.publishedAt) updateData.publishedAt = new Date();
    return this.prisma.blogPost.update({ where: { id }, data: updateData });
  }

  async remove(id: string) {
    const post = await this.findOne(id);
    if (post.coverId) await this.uploadService.deleteFile(post.coverId);
    return this.prisma.blogPost.delete({ where: { id } });
  }

  async uploadCover(id: string, file: Express.Multer.File) {
    const post = await this.findOne(id);
    if (post.coverId) await this.uploadService.deleteFile(post.coverId);
    const { url, publicId } = await this.uploadService.uploadImage(file, 'portfolio/blog');
    return this.prisma.blogPost.update({ where: { id }, data: { coverImage: url, coverId: publicId } });
  }

  async getStats() {
    const [total, published, featured] = await Promise.all([
      this.prisma.blogPost.count(),
      this.prisma.blogPost.count({ where: { published: true } }),
      this.prisma.blogPost.count({ where: { featured: true } }),
    ]);
    return { total, published, featured };
  }
}
