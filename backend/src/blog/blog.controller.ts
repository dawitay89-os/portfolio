import {
  Controller, Get, Post, Patch, Delete,
  Param, Body, UseGuards, UseInterceptors, UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { BlogService } from './blog.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get() findAll() { return this.blogService.findAll(true); }
  @Get('slug/:slug') findBySlug(@Param('slug') slug: string) { return this.blogService.findBySlug(slug); }

  @Get('admin/all') @UseGuards(JwtAuthGuard) findAllAdmin() { return this.blogService.findAll(false); }
  @Get('admin/stats') @UseGuards(JwtAuthGuard) getStats() { return this.blogService.getStats(); }

  @Post() @UseGuards(JwtAuthGuard)
  create(@Body() data: any) { return this.blogService.create(data); }

  @Patch(':id') @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() data: any) { return this.blogService.update(id, data); }

  @Delete(':id') @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) { return this.blogService.remove(id); }

  @Post(':id/cover') @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 10 * 1024 * 1024 } }))
  uploadCover(@Param('id') id: string, @UploadedFile() file: Express.Multer.File) {
    return this.blogService.uploadCover(id, file);
  }
}
