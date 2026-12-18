import { Controller, Get, UseGuards } from '@nestjs/common';
import { PlansService } from './plans.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import type { AuthUser } from '../auth/decorators/current-user.decorator';
import { SubscriptionGuard } from './guards/subscription.guard';
@Controller('plans')
export class PlansController {
  constructor(private readonly plansService: PlansService) {}
  @Get()
  getPlans() {
    return this.plansService.getPlans();
  }
  @UseGuards(JwtAuthGuard)
  @Get('me')
  getMe(@CurrentUser() user: AuthUser) {
    return this.plansService.getMySubscription(user.userId, user.email);
  }
  @UseGuards(JwtAuthGuard, SubscriptionGuard)
  @Get('server-metrics')
  getServerMetrics(@CurrentUser() user: AuthUser) {
    return {
      message: `MWWeb Mumbai NVMe Cluster active for ${user.email}`,
      serverStats: {
        uptime: '99.99%',
        location: 'Mumbai, IN (Tier-4 Data Center)',
        ipAddress: '103.214.168.42',
        nameservers: ['ns1.mwweb.in', 'ns2.mwweb.in'],
      },
    };
  }
}