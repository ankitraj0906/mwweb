import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Website, WebsiteDocument } from './schemas/website.schema';
import { CreateWebsiteDto } from './dto/create-website.dto';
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
@Injectable()
export class WebsitesService {
  constructor(
    @InjectModel(Website.name) private websiteModel: Model<WebsiteDocument>,
    @InjectModel(Subscription.name)
    private subscriptionModel: Model<SubscriptionDocument>,
    @InjectModel(PlanConfig.name)
    private planConfigModel: Model<PlanConfigDocument>,
  ) {}
  async checkDomainAvailability(rawDomain: string) {
    const clean = rawDomain
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, '')
      .replace(/\s+/g, '')
      .trim();
    if (!clean) {
      throw new BadRequestException('Domain name required');
    }
    const domain = clean.includes('.') ? clean : `${clean}.in`;
    const existing = await this.websiteModel.findOne({ domain }).lean();
    const reserved = ['google.com', 'amazon.in', 'mwweb.in'];
    const available = !existing && !reserved.includes(domain);
    return {
      domain,
      available,
      price: domain.endsWith('.in') ? 499 : 899,
    };
  }
  async findAll(userId: string) {
    return this.websiteModel.find({ userId }).sort({ createdAt: -1 }).exec();
  }
  async create(userId: string, dto: CreateWebsiteDto) {
    const sub = await this.subscriptionModel.findOne({ userId });
    const hasActiveHosting =
      sub &&
      sub.plan !== PlanType.FREE &&
      sub.status === SubStatus.ACTIVE &&
      (!sub.endDate || new Date(sub.endDate) > new Date());
    if (!hasActiveHosting) {
      throw new ForbiddenException(
        'Aapke account par koi active MWWeb hosting plan nahi hai. Pehle plan activate karein.',
      );
    }
    const planConfig = await this.planConfigModel.findOne({ planId: sub.plan });
    const limit =
      planConfig?.maxWebsites ?? (sub.plan === PlanType.STARTER ? 1 : -1);
    if (limit !== -1) {
      const count = await this.websiteModel.countDocuments({ userId });
      if (count >= limit) {
        throw new ForbiddenException(
          `${sub.plan} plan me max ${limit} website(s) host kar sakte hain. Unlimited sites ke liye Business ya Turbo par upgrade karein!`,
        );
      }
    }
    const cleanDomain = dto.domain
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, '')
      .trim();
    if (!cleanDomain.includes('.')) {
      throw new BadRequestException(
        'Valid domain name daalein (jaise mybrand.in)',
      );
    }
    const duplicate = await this.websiteModel.findOne({ domain: cleanDomain });
    if (duplicate) {
      throw new ConflictException(`Domain ${cleanDomain} pehle se hosted hai`);
    }
    return this.websiteModel.create({
      userId,
      domain: cleanDomain,
      phpVersion: dto.phpVersion || '8.3',
      sslActive: true,
    });
  }
  async toggleSsl(userId: string, id: string) {
    const site = await this.websiteModel.findOne({ _id: id, userId });
    if (!site) throw new NotFoundException('Website not found');
    site.sslActive = !site.sslActive;
    return site.save();
  }
  async remove(userId: string, id: string) {
    const deleted = await this.websiteModel.findOneAndDelete({
      _id: id,
      userId,
    });
    if (!deleted) throw new NotFoundException('Website not found');
    return { deleted: true, id };
  }
}