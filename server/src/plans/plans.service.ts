import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  PlanType,
  SubStatus,
  Subscription,
  SubscriptionDocument,
} from './schemas/subscription.schema';
import { PlanConfig, PlanConfigDocument } from './schemas/plan-config.schema';
@Injectable()
export class PlansService implements OnModuleInit {
  constructor(
    @InjectModel(Subscription.name)
    private subscriptionModel: Model<SubscriptionDocument>,
    @InjectModel(PlanConfig.name)
    private planConfigModel: Model<PlanConfigDocument>,
  ) {}
  async onModuleInit() {
    const count = await this.planConfigModel.countDocuments();
    if (count === 0) {
      await this.planConfigModel.insertMany([
        {
          planId: PlanType.STARTER,
          name: 'MWWeb Starter',
          tagline: 'Perfect for blogs, portfolios & small sites',
          price: 149,
          maxWebsites: 1,
          storage: '15 GB NVMe SSD',
          bandwidth: '100 GB Bandwidth',
          popular: false,
          features: [
            'Host 1 Website',
            '15 GB Pure NVMe SSD Storage',
            '100 GB Monthly Bandwidth',
            'Free Let’s Encrypt SSL',
            '2 Business Email Accounts',
            'Weekly Automated Backups',
          ],
        },
        {
          planId: PlanType.BUSINESS,
          name: 'MWWeb Business',
          tagline: 'Most popular for agencies & growing brands',
          price: 299,
          maxWebsites: -1,
          storage: '50 GB NVMe SSD',
          bandwidth: 'Unmetered Bandwidth',
          popular: true,
          features: [
            'Host Unlimited Websites',
            '50 GB Pure NVMe SSD Storage',
            'Unmetered Bandwidth',
            'Free .IN Domain + Unlimited SSL',
            'Unlimited Business Emails',
            'Daily Backups + LiteSpeed Cache',
          ],
        },
        {
          planId: PlanType.TURBO,
          name: 'MWWeb Turbo Cloud',
          tagline: 'Dedicated resources for high-traffic e-commerce',
          price: 699,
          maxWebsites: -1,
          storage: '120 GB NVMe SSD',
          bandwidth: 'Unmetered + Global CDN',
          popular: false,
          features: [
            'Host Unlimited Websites',
            '120 GB Pure NVMe SSD Storage',
            '4 Core CPU / 4 GB Dedicated RAM',
            'Free Domain + Wildcard SSL',
            'Real-Time + Daily Backups',
            '24/7 Priority DevOps Support',
          ],
        },
      ]);
    }
  }
  async getPlans() {
    const order = [PlanType.STARTER, PlanType.BUSINESS, PlanType.TURBO];
    const plans = await this.planConfigModel.find().lean().exec();
    return plans.sort(
      (a, b) =>
        order.indexOf(a.planId as PlanType) -
        order.indexOf(b.planId as PlanType),
    );
  }
  async updatePlan(planId: string, updates: Partial<PlanConfig>) {
    const updated = await this.planConfigModel.findOneAndUpdate(
      { planId },
      { $set: updates },
      { new: true },
    );
    if (!updated) throw new NotFoundException(`Plan ${planId} not found`);
    return updated;
  }
  async getMySubscription(userId: string, email: string) {
    let subscription = await this.subscriptionModel.findOne({ userId });
    if (!subscription) {
      subscription = await this.subscriptionModel.create({
        userId,
        email,
        plan: PlanType.FREE,
        status: SubStatus.ACTIVE,
      });
    } else if (
      subscription.plan !== PlanType.FREE &&
      subscription.endDate &&
      new Date() > new Date(subscription.endDate)
    ) {
      subscription.status = SubStatus.EXPIRED;
      subscription.plan = PlanType.FREE;
      await subscription.save();
    }
    return { subscription };
  }
}