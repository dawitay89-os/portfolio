import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { UploadService } from '../upload/upload.service';

@Injectable()
export class ProfileService {
  constructor(
    private prisma: PrismaService,
    private uploadService: UploadService,
  ) {}

  async getProfile() {
    const profile = await this.prisma.profile.findFirst();
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async updateProfile(dto: UpdateProfileDto) {
    const existing = await this.prisma.profile.findFirst();
    if (existing) {
      return this.prisma.profile.update({ where: { id: existing.id }, data: dto });
    }
    return this.prisma.profile.create({ data: dto as any });
  }

  async updateProfileImage(file: Express.Multer.File) {
    const existing = await this.prisma.profile.findFirst();

    // Delete old image from Cloudinary
    if (existing?.profileImageId) {
      await this.uploadService.deleteFile(existing.profileImageId);
    }

    const { url, publicId } = await this.uploadService.uploadImage(file, 'portfolio/profile');

    if (existing) {
      return this.prisma.profile.update({
        where: { id: existing.id },
        data: { profileImage: url, profileImageId: publicId },
      });
    }
    return this.prisma.profile.create({
      data: { profileImage: url, profileImageId: publicId, fullName: '', title: '', bio: '', email: '' },
    });
  }
}
