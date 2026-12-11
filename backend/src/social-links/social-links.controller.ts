import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { SocialLinksService } from './social-links.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('social-links')
export class SocialLinksController {
  constructor(private readonly service: SocialLinksService) {}

  @Get() findAll() { return this.service.findAll(true); }

  @Get('admin/all') @UseGuards(JwtAuthGuard)
  findAllAdmin() { return this.service.findAll(false); }

  @Post() @UseGuards(JwtAuthGuard)
  create(@Body() data: any) { return this.service.create(data); }

  @Patch(':id') @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() data: any) { return this.service.update(id, data); }

  @Delete(':id') @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) { return this.service.remove(id); }
}
