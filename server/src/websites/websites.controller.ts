import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { WebsitesService } from './websites.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { AuthUser } from '../auth/decorators/current-user.decorator';
import { CreateWebsiteDto } from './dto/create-website.dto';
@Controller('websites')
export class WebsitesController {
  constructor(private readonly websitesService: WebsitesService) {}
  @Get('check-domain')
  checkDomain(@Query('domain') domain?: string) {
    return this.websitesService.checkDomainAvailability(domain || '');
  }
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@CurrentUser() user: AuthUser) {
    return this.websitesService.findAll(user.userId);
  }
  @UseGuards(JwtAuthGuard)
  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateWebsiteDto) {
    return this.websitesService.create(user.userId, dto);
  }
  @UseGuards(JwtAuthGuard)
  @Patch(':id/ssl')
  toggleSsl(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.websitesService.toggleSsl(user.userId, id);
  }
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@CurrentUser() user: AuthUser, @Param('id') id: string) {
    return this.websitesService.remove(user.userId, id);
  }
}