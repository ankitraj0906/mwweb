import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import Razorpay from 'razorpay';
import * as crypto from 'node:crypto';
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
import { VerifyPaymentDto } from './dto/payment.dto';
type HostingPlan = PlanType.STARTER | PlanType.BUSINESS | PlanType.TURBO;
@Injectable()
export class PaymentsService {
  private readonly fallbackPricing: Record<HostingPlan, number> = {
    [PlanType.STARTER]: 149,
    [PlanType.BUSINESS]: 299,
    [PlanType.TURBO]: 699,
  };
  constructor(
    private configService: ConfigService,
    @InjectModel(Subscription.name)
    private subscriptionModel: Model<SubscriptionDocument>,
    @InjectModel(PlanConfig.name)
    private planConfigModel: Model<PlanConfigDocument>,
  ) {}
  private getRazorpayClient() {
    const key_id = this.configService.get<string>('RAZORPAY_KEY_ID');
    const key_secret = this.configService.get<string>('RAZORPAY_KEY_SECRET');
    if (!key_id || !key_secret) {
      throw new BadRequestException(
        'Razorpay keys server/.env me set nahi hain',
      );
    }
    const RazorpayClient = (Razorpay as any).default || Razorpay;
    return {
      client: new RazorpayClient({ key_id, key_secret }),
      key_id,
      key_secret,
    };
  }
  async createOrder(
    user: { userId: string; email: string },
    plan: HostingPlan,
  ) {
    const { client, key_id } = this.getRazorpayClient();
    const planDoc = await this.planConfigModel.findOne({ planId: plan });
    const amountInr = planDoc ? planDoc.price : this.fallbackPricing[plan];
    const order = await client.orders.create({
      amount: amountInr * 100,
      currency: 'INR',
      receipt: `mwweb_${Date.now()}`,
      notes: {
        userId: user.userId,
        email: user.email,
        plan,
      },
    });
    await this.subscriptionModel.findOneAndUpdate(
      { userId: user.userId },
      { email: user.email, razorpayOrderId: order.id },
      { upsert: true },
    );
    return {
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: key_id,
      plan,
    };
  }
  async verifyPayment(
    user: { userId: string; email: string },
    dto: VerifyPaymentDto,
  ) {
    const { key_secret } = this.getRazorpayClient();
    const expectedSignature = crypto
      .createHmac('sha256', key_secret)
      .update(`${dto.razorpay_order_id}|${dto.razorpay_payment_id}`)
      .digest('hex');
    if (expectedSignature !== dto.razorpay_signature) {
      throw new BadRequestException('Invalid Razorpay payment signature');
    }
    const startDate = new Date();
    const endDate = new Date(startDate.getTime() + 30 * 24 * 60 * 60 * 1000);
    const subscription = await this.subscriptionModel.findOneAndUpdate(
      { userId: user.userId },
      {
        email: user.email,
        plan: dto.plan,
        status: SubStatus.ACTIVE,
        startDate,
        endDate,
        razorpayOrderId: dto.razorpay_order_id,
        razorpayPaymentId: dto.razorpay_payment_id,
      },
      { new: true, upsert: true },
    );
    return {
      success: true,
      message: `${dto.plan} Hosting plan activate ho gaya!`,
      subscription,
    };
  }
  async handleWebhook(rawBody: string, signature?: string) {
    const webhookSecret = this.configService.get<string>(
      'RAZORPAY_WEBHOOK_SECRET',
    );
    if (!webhookSecret) {
      throw new BadRequestException('RAZORPAY_WEBHOOK_SECRET is missing');
    }
    if (!signature) {
      throw new UnauthorizedException('Webhook signature missing');
    }
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(rawBody)
      .digest('hex');
    if (expectedSignature !== signature) {
      throw new UnauthorizedException('Invalid webhook signature');
    }
    const payload = JSON.parse(rawBody);
    if (payload.event === 'payment.captured') {
      const payment = payload.payload?.payment?.entity;
      const userId = payment?.notes?.userId as string | undefined;
      const email = payment?.notes?.email as string | undefined;
      const plan = payment?.notes?.plan as HostingPlan | undefined;
      if (userId && plan && this.fallbackPricing[plan]) {
        const startDate = new Date();
        const endDate = new Date(
          startDate.getTime() + 30 * 24 * 60 * 60 * 1000,
        );
        await this.subscriptionModel.findOneAndUpdate(
          { userId },
          {
            ...(email ? { email } : {}),
            plan,
            status: SubStatus.ACTIVE,
            startDate,
            endDate,
            razorpayOrderId: payment.order_id,
            razorpayPaymentId: payment.id,
          },
          { new: true, upsert: true },
        );
      }
    }
    return { received: true };
  }
}