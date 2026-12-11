import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { SkillsService } from './skills.service';
import { CreateSkillDto, CreateSkillCategoryDto } from './dto/create-skill.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('skills')
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Get('categories') findAllCategories() { return this.skillsService.findAllCategories(); }
  @Get() findAll() { return this.skillsService.findAll(); }

  @Post('categories') @UseGuards(JwtAuthGuard)
  createCategory(@Body() dto: CreateSkillCategoryDto) { return this.skillsService.createCategory(dto); }

  @Patch('categories/:id') @UseGuards(JwtAuthGuard)
  updateCategory(@Param('id') id: string, @Body() dto: Partial<CreateSkillCategoryDto>) {
    return this.skillsService.updateCategory(id, dto);
  }

  @Delete('categories/:id') @UseGuards(JwtAuthGuard)
  deleteCategory(@Param('id') id: string) { return this.skillsService.deleteCategory(id); }

  @Post() @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateSkillDto) { return this.skillsService.create(dto); }

  @Patch(':id') @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() dto: Partial<CreateSkillDto>) {
    return this.skillsService.update(id, dto);
  }

  @Delete(':id') @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) { return this.skillsService.remove(id); }
}
