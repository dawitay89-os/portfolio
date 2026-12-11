import {
  Controller, Get, Patch, Post,
  Body, UseGuards, UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProfileService } from './profile.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  // Public
  @Get()
  getProfile() {
    return this.profileService.getProfile();
  }

  // Admin only
  @Patch()
  @UseGuards(JwtAuthGuard)
  updateProfile(@Body() dto: UpdateProfileDto) {
    return this.profileService.updateProfile(dto);
  }

  @Post('image')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 10 * 1024 * 1024 } }))
  updateImage(@UploadedFile() file: Express.Multer.File) {
    return this.profileService.updateProfileImage(file);
  }
}
