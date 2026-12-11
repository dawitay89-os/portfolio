import {
  Controller, Get, Post, Patch, Delete,
  Body, Param, Query, UseGuards, Req,
} from '@nestjs/common';
import { Request } from 'express';
import { ContactService } from './contact.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  // Public
  @Post()
  create(@Body() dto: CreateMessageDto, @Req() req: Request) {
    const ip = req.ip || req.socket?.remoteAddress;
    return this.contactService.create(dto, ip);
  }

  // Admin
  @Get() @UseGuards(JwtAuthGuard)
  findAll(@Query('status') status?: string) { return this.contactService.findAll(status); }

  @Get('stats') @UseGuards(JwtAuthGuard)
  getStats() { return this.contactService.getStats(); }

  @Get(':id') @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string) { return this.contactService.findOne(id); }

  @Patch(':id/status') @UseGuards(JwtAuthGuard)
  updateStatus(@Param('id') id: string, @Body('status') status: string) {
    return this.contactService.updateStatus(id, status);
  }

  @Delete(':id') @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) { return this.contactService.remove(id); }
}
