import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { ExperienceService } from './experience.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('experience')
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}

  @Get() findAll() { return this.experienceService.findAll(); }

  @Post() @UseGuards(JwtAuthGuard)
  create(@Body() data: any) { return this.experienceService.create(data); }

  @Patch(':id') @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() data: any) { return this.experienceService.update(id, data); }

  @Delete(':id') @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) { return this.experienceService.remove(id); }
}
