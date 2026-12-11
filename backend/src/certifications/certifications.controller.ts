import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { CertificationsService } from './certifications.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('certifications')
export class CertificationsController {
  constructor(private readonly service: CertificationsService) {}

  @Get() findAll() { return this.service.findAll(); }

  @Post() @UseGuards(JwtAuthGuard)
  create(@Body() data: any) { return this.service.create(data); }

  @Patch(':id') @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() data: any) { return this.service.update(id, data); }

  @Delete(':id') @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) { return this.service.remove(id); }
}
