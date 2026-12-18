import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { User, UserSchema } from '../auth/schemas/user.schema';
import {
  Subscription,
  SubscriptionSchema,
} from '../plans/schemas/subscription.schema';
import {
  PlanConfig,
  PlanConfigSchema,
} from '../plans/schemas/plan-config.schema';
import { Website, WebsiteSchema } from '../websites/schemas/website.schema';
import { AuthModule } from '../auth/auth.module';
import { PlansModule } from '../plans/plans.module';
@Module({
  imports: [
    AuthModule,
    PlansModule,
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Subscription.name, schema: SubscriptionSchema },
      { name: PlanConfig.name, schema: PlanConfigSchema },
      { name: Website.name, schema: WebsiteSchema },
    ]),
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}