import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { WebsitesController } from './websites.controller';
import { WebsitesService } from './websites.service';
import { Website, WebsiteSchema } from './schemas/website.schema';
import {
  Subscription,
  SubscriptionSchema,
} from '../plans/schemas/subscription.schema';
import {
  PlanConfig,
  PlanConfigSchema,
} from '../plans/schemas/plan-config.schema';
import { AuthModule } from '../auth/auth.module';
@Module({
  imports: [
    AuthModule,
    MongooseModule.forFeature([
      { name: Website.name, schema: WebsiteSchema },
      { name: Subscription.name, schema: SubscriptionSchema },
      { name: PlanConfig.name, schema: PlanConfigSchema },
    ]),
  ],
  controllers: [WebsitesController],
  providers: [WebsitesService],
  exports: [MongooseModule],
})
export class WebsitesModule {}