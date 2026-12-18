import { IsIn, IsNotEmpty, IsString } from 'class-validator';
import { PlanType } from '../../plans/schemas/subscription.schema';
export class CreateOrderDto {
  @IsNotEmpty()
  @IsIn([PlanType.STARTER, PlanType.BUSINESS, PlanType.TURBO])
  plan!: PlanType.STARTER | PlanType.BUSINESS | PlanType.TURBO;
}
export class VerifyPaymentDto {
  @IsString()
  @IsNotEmpty()
  razorpay_order_id!: string;
  @IsString()
  @IsNotEmpty()
  razorpay_payment_id!: string;
  @IsString()
  @IsNotEmpty()
  razorpay_signature!: string;
  @IsNotEmpty()
  @IsIn([PlanType.STARTER, PlanType.BUSINESS, PlanType.TURBO])
  plan!: PlanType.STARTER | PlanType.BUSINESS | PlanType.TURBO;
}