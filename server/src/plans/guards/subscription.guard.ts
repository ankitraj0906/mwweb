import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuthUser } from '../../auth/decorators/current-user.decorator';
import {
  PlanType,
  SubStatus,
  Subscription,
  SubscriptionDocument,
} from '../schemas/subscription.schema';
@Injectable()
export class SubscriptionGuard implements CanActivate {
  constructor(
    @InjectModel(Subscription.name)
    private subscriptionModel: Model<SubscriptionDocument>,
  ) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<{
      user?: AuthUser;
      subscription?: SubscriptionDocument;
    }>();
    const user = request.user;
    if (!user) {
      throw new ForbiddenException('User context missing');
    }
    const sub = await this.subscriptionModel.findOne({ userId: user.userId });
    if (!sub || sub.plan === PlanType.FREE) {
      throw new ForbiddenException(
        'Active MWWeb Hosting plan required to access server metrics',
      );
    }
    if (sub.endDate && new Date() > new Date(sub.endDate)) {
      sub.status = SubStatus.EXPIRED;
      sub.plan = PlanType.FREE;
      await sub.save();
      throw new ForbiddenException(
        'Aapka hosting plan expire ho chuka hai. Please renew karein.',
      );
    }
    if (sub.status !== SubStatus.ACTIVE) {
      throw new ForbiddenException('Subscription active nahi hai');
    }
    request.subscription = sub;
    return true;
  }
}