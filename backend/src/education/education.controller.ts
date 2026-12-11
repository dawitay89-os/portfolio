import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { EducationService } from './education.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('education')
export class EducationController {
  constructor(private readonly educationService: EducationService) {}

  @Get() findAll() { return this.educationService.findAll(); }
  @Get(':id') findOne(@Param('id') id: string) { return this.educationService.findOne(id); }

  @Post() @UseGuards(JwtAuthGuard)
  create(@Body() data: any) { return this.educationService.create(data); }

  @Patch(':id') @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() data: any) { return this.educationService.update(id, data); }

  @Delete(':id') @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) { return this.educationService.remove(id); }
}
