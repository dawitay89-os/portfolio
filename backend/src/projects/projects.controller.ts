import {
  Controller, Get, Post, Patch, Delete,
  Param, Body, Query, UseGuards,
  UseInterceptors, UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  // Public routes
  @Get()
  findPublished(
    @Query('category') category?: string,
    @Query('tech') tech?: string,
  ) {
    return this.projectsService.findPublished({ category, tech });
  }

  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return this.projectsService.findBySlug(slug);
  }

  // Admin routes
  @Get('admin/all')
  @UseGuards(JwtAuthGuard)
  findAll(
    @Query('category') category?: string,
    @Query('tech') tech?: string,
    @Query('featured') featured?: string,
    @Query('published') published?: string,
  ) {
    return this.projectsService.findAll({
      category,
      tech,
      featured: featured !== undefined ? featured === 'true' : undefined,
      published: published !== undefined ? published === 'true' : undefined,
    });
  }

  @Get('admin/stats')
  @UseGuards(JwtAuthGuard)
  getStats() {
    return this.projectsService.getStats();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string) {
    return this.projectsService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateProjectDto) {
    return this.projectsService.create(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() dto: UpdateProjectDto) {
    return this.projectsService.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.projectsService.remove(id);
  }

  @Post(':id/thumbnail')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 10 * 1024 * 1024 } }))
  uploadThumbnail(@Param('id') id: string, @UploadedFile() file: Express.Multer.File) {
    return this.projectsService.uploadThumbnail(id, file);
  }

  @Post(':id/images')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file', { limits: { fileSize: 10 * 1024 * 1024 } }))
  addImage(@Param('id') id: string, @UploadedFile() file: Express.Multer.File) {
    return this.projectsService.addImage(id, file);
  }

  @Delete('images/:imageId')
  @UseGuards(JwtAuthGuard)
  removeImage(@Param('imageId') imageId: string) {
    return this.projectsService.removeImage(imageId);
  }
}
