import { IsString, IsOptional, IsEmail, IsBoolean, IsNumber } from 'class-validator';

export class UpdateProfileDto {
  @IsOptional() @IsString() fullName?: string;
  @IsOptional() @IsString() title?: string;
  @IsOptional() @IsString() tagline?: string;
  @IsOptional() @IsString() bio?: string;
  @IsOptional() @IsEmail()  email?: string;
  @IsOptional() @IsString() phone?: string;
  @IsOptional() @IsString() whatsapp?: string;
  @IsOptional() @IsString() telegram?: string;
  @IsOptional() @IsString() location?: string;
  @IsOptional() @IsNumber()  yearsExperience?: number;
  @IsOptional() @IsBoolean() availableForWork?: boolean;
}
