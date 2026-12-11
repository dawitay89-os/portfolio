import { IsString, IsOptional, IsNumber, IsBoolean, Min, Max } from 'class-validator';

export class CreateSkillCategoryDto {
  @IsString() name: string;
  @IsOptional() @IsNumber() sortOrder?: number;
}

export class CreateSkillDto {
  @IsString() name: string;
  @IsString() categoryId: string;
  @IsOptional() @IsNumber() @Min(0) @Max(100) level?: number;
  @IsOptional() @IsString() icon?: string;
  @IsOptional() @IsString() color?: string;
  @IsOptional() @IsNumber() sortOrder?: number;
  @IsOptional() @IsBoolean() isVisible?: boolean;
}
