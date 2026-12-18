import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
export type SubscriptionDocument = HydratedDocument<Subscription>;
export enum PlanType {
  FREE = 'FREE',
  STARTER = 'STARTER',
  BUSINESS = 'BUSINESS',
  TURBO = 'TURBO',
}
export enum SubStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
}
@Schema({ timestamps: true })
export class Subscription {
  @Prop({ required: true, unique: true })
  userId!: string;
  @Prop({ required: true })
  email!: string;
  @Prop({ type: String, enum: PlanType, default: PlanType.FREE })
  plan!: PlanType;
  @Prop({ type: String, enum: SubStatus, default: SubStatus.ACTIVE })
  status!: SubStatus;
  @Prop()
  startDate?: Date;
  @Prop()
  endDate?: Date;
  @Prop()
  razorpayOrderId?: string;
  @Prop()
  razorpayPaymentId?: string;
}
export const SubscriptionSchema = SchemaFactory.createForClass(Subscription);