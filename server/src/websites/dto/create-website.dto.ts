import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
export class CreateWebsiteDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  domain!: string;
  @IsString()
  @IsOptional()
  phpVersion?: string;
}