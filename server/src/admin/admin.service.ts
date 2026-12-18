import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument, UserRole } from '../auth/schemas/user.schema';
import {
  PlanType,
  SubStatus,
  Subscription,
  SubscriptionDocument,
} from '../plans/schemas/subscription.schema';
import {
  PlanConfig,
  PlanConfigDocument,
} from '../plans/schemas/plan-config.schema';
import { Website, WebsiteDocument } from '../websites/schemas/website.schema';
import { PlansService } from '../plans/plans.service';
import { UpdatePlanConfigDto } from './dto/admin.dto';
@Injectable()
export class AdminService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Subscription.name)
    private subscriptionModel: Model<SubscriptionDocument>,
    @InjectModel(PlanConfig.name)
    private planConfigModel: Model<PlanConfigDocument>,
    @InjectModel(Website.name) private websiteModel: Model<WebsiteDocument>,
    private plansService: PlansService,
  ) {}
  async getStats() {
    const [totalUsers, activePaidSubs, totalWebsites, plans] =
      await Promise.all([
        this.userModel.countDocuments(),
        this.subscriptionModel
          .find({ plan: { $ne: PlanType.FREE }, status: SubStatus.ACTIVE })
          .lean(),
        this.websiteModel.countDocuments(),
        this.planConfigModel.find().lean(),
      ]);
    const priceMap: Record<string, number> = {};
    for (const p of plans) {
      priceMap[p.planId] = p.price;
    }
    const totalRevenue = activePaidSubs.reduce(
      (sum, sub) => sum + (priceMap[sub.plan] || 0),
      0,
    );
    return {
      totalUsers,
      activePaidCount: activePaidSubs.length,
      totalWebsites,
      totalRevenue,
    };
  }
  async getAllUsers() {
    const [users, subs] = await Promise.all([
      this.userModel
        .find()
        .select('-passwordHash')
        .sort({ createdAt: -1 })
        .lean(),
      this.subscriptionModel.find().lean(),
    ]);
    const subMap = new Map(subs.map((s) => [s.userId, s]));
    return users.map((u) => {
      const uid = String(u._id);
      const sub = subMap.get(uid);
      return {
        userId: uid,
        name: u.name,
        email: u.email,
        role: u.role,
        plan: sub?.plan || PlanType.FREE,
        status: sub?.status || SubStatus.ACTIVE,
        endDate: sub?.endDate || null,
      };
    });
  }
  async updateUserPlan(userId: string, plan: PlanType) {
    const user = await this.userModel.findById(userId).lean();
    if (!user) throw new NotFoundException('User not found');
    const isFree = plan === PlanType.FREE;
    const startDate = isFree ? undefined : new Date();
    const endDate = isFree
      ? undefined
      : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
    return this.subscriptionModel.findOneAndUpdate(
      { userId },
      {
        email: user.email,
        plan,
        status: SubStatus.ACTIVE,
        startDate,
        endDate,
      },
      { new: true, upsert: true },
    );
  }
  async updateUserRole(userId: string, role: UserRole) {
    const updated = await this.userModel
      .findByIdAndUpdate(userId, { role }, { new: true })
      .select('-passwordHash');
    if (!updated) throw new NotFoundException('User not found');
    return updated;
  }
  async getAllWebsites() {
    const [websites, users] = await Promise.all([
      this.websiteModel.find().sort({ createdAt: -1 }).lean().exec(),
      this.userModel.find().select('email name').lean().exec(),
    ]);
    const userMap = new Map(users.map((u) => [String(u._id), u]));
    return websites.map((site) => {
      const owner = userMap.get(site.userId);
      return {
        ...site,
        ownerEmail: owner?.email || 'Unknown',
      };
    });
  }
  async deleteWebsite(id: string) {
    const deleted = await this.websiteModel.findByIdAndDelete(id);
    if (!deleted) throw new NotFoundException('Website not found');
    return { deleted: true, id };
  }
  async updatePlanConfig(planId: string, dto: UpdatePlanConfigDto) {
    return this.plansService.updatePlan(planId, dto);
  }
}