import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
export type WebsiteDocument = HydratedDocument<Website>;
@Schema({ timestamps: true })
export class Website {
  @Prop({ required: true, index: true })
  userId!: string;
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  domain!: string;
  @Prop({ default: '8.3' })
  phpVersion!: string;
  @Prop({ default: true })
  sslActive!: boolean;
  @Prop({ default: 'ACTIVE' })
  status!: string;
}
export const WebsiteSchema = SchemaFactory.createForClass(Website);