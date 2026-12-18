import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PlansController } from './plans.controller';
import { PlansService } from './plans.service';
import { Subscription, SubscriptionSchema } from './schemas/subscription.schema';
import { PlanConfig, PlanConfigSchema } from './schemas/plan-config.schema';
import { SubscriptionGuard } from './guards/subscription.guard';
import { AuthModule } from '../auth/auth.module';
@Module({
  imports: [
    AuthModule,
    MongooseModule.forFeature([
      { name: Subscription.name, schema: SubscriptionSchema },
      { name: PlanConfig.name, schema: PlanConfigSchema },
    ]),
  ],
  controllers: [PlansController],
  providers: [PlansService, SubscriptionGuard],
  exports: [PlansService, MongooseModule],
})
export class PlansModule {}