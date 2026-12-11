import {
  Controller, Get, Post, Patch, Delete,
  Param, UseGuards, UseInterceptors, UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ResumeService } from './resume.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('resume')
export class ResumeController {
  constructor(private readonly resumeService: ResumeService) {}

  @Get() getActive() { return this.resumeService.getActive(); }

  @Get('all') @UseGuards(JwtAuthGuard)
  findAll() { return this.resumeService.findAll(); }

  @Post('upload') @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 20 * 1024 * 1024 } }))
  upload(@UploadedFile() file: Express.Multer.File) {
    return this.resumeService.upload(file);
  }

  @Patch(':id/activate') @UseGuards(JwtAuthGuard)
  setActive(@Param('id') id: string) { return this.resumeService.setActive(id); }

  @Delete(':id') @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) { return this.resumeService.remove(id); }
}
