import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  UseGuards,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../auth/schemas/user.schema';
import {
  UpdatePlanConfigDto,
  UpdateUserPlanDto,
  UpdateUserRoleDto,
} from './dto/admin.dto';
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}
  @Get('stats')
  getStats() {
    return this.adminService.getStats();
  }
  @Get('users')
  getUsers() {
    return this.adminService.getAllUsers();
  }
  @Patch('users/:userId/plan')
  updateUserPlan(
    @Param('userId') userId: string,
    @Body() dto: UpdateUserPlanDto,
  ) {
    return this.adminService.updateUserPlan(userId, dto.plan);
  }
  @Patch('users/:userId/role')
  updateUserRole(
    @Param('userId') userId: string,
    @Body() dto: UpdateUserRoleDto,
  ) {
    return this.adminService.updateUserRole(userId, dto.role);
  }
  @Get('websites')
  getWebsites() {
    return this.adminService.getAllWebsites();
  }
  @Delete('websites/:id')
  deleteWebsite(@Param('id') id: string) {
    return this.adminService.deleteWebsite(id);
  }
  @Patch('plans/:planId')
  updatePlan(
    @Param('planId') planId: string,
    @Body() dto: UpdatePlanConfigDto,
  ) {
    return this.adminService.updatePlanConfig(planId, dto);
  }
}