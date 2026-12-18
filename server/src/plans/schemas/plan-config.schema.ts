import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
export type PlanConfigDocument = HydratedDocument<PlanConfig>;
@Schema({ timestamps: true })
export class PlanConfig {
  @Prop({ required: true, unique: true })
  planId!: string; // STARTER | BUSINESS | TURBO
  @Prop({ required: true })
  name!: string;
  @Prop({ required: true })
  tagline!: string;
  @Prop({ required: true })
  price!: number;
  @Prop({ default: 1 })
  maxWebsites!: number; // -1 = Unlimited
  @Prop({ default: '15 GB NVMe SSD' })
  storage!: string;
  @Prop({ default: 'Unmetered' })
  bandwidth!: string;
  @Prop({ default: false })
  popular!: boolean;
  @Prop({ type: [String], default: [] })
  features!: string[];
}
export const PlanConfigSchema = SchemaFactory.createForClass(PlanConfig);