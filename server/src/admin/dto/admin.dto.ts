import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  Min,
} from 'class-validator';
import { PlanType } from '../../plans/schemas/subscription.schema';
import { UserRole } from '../../auth/schemas/user.schema';
export class UpdateUserPlanDto {
  @IsEnum(PlanType)
  plan!: PlanType;
}
export class UpdateUserRoleDto {
  @IsEnum(UserRole)
  role!: UserRole;
}
export class UpdatePlanConfigDto {
  @IsOptional()
  @IsString()
  name?: string;
  @IsOptional()
  @IsString()
  tagline?: string;
  @IsOptional()
  @IsNumber()
  @Min(1)
  price?: number;
  @IsOptional()
  @IsNumber()
  maxWebsites?: number;
  @IsOptional()
  @IsString()
  storage?: string;
  @IsOptional()
  @IsString()
  bandwidth?: string;
  @IsOptional()
  @IsBoolean()
  popular?: boolean;
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  features?: string[];
}