import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { SettingsService } from './settings.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('settings')
export class SettingsController {
  constructor(private readonly settingsService: SettingsService) {}

  @Get() getAll() { return this.settingsService.getAll(); }

  @Post() @UseGuards(JwtAuthGuard)
  bulkUpdate(@Body() body: { settings: Array<{ key: string; value: any }> }) {
    return this.settingsService.bulkUpdate(body.settings);
  }

  @Post('single') @UseGuards(JwtAuthGuard)
  set(@Body() body: { key: string; value: any; type?: string; group?: string }) {
    return this.settingsService.set(body.key, body.value, body.type, body.group);
  }
}
