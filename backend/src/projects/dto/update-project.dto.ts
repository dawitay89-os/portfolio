import {
    IsString, IsOptional, IsBoolean, IsArray,
    IsEnum, IsDateString, IsNumber,
} from 'class-validator';
import { ProjectStatus } from './create-project.dto';

export class UpdateProjectDto {
    @IsOptional() @IsString() title?: string;
    @IsOptional() @IsString() description?: string;
    @IsOptional() @IsString() shortDesc?: string;
    @IsOptional() @IsArray() @IsString({ each: true }) technologies?: string[];
    @IsOptional() @IsString() category?: string;
    @IsOptional() @IsEnum(ProjectStatus) status?: ProjectStatus;
    @IsOptional() @IsString() githubUrl?: string;
    @IsOptional() @IsString() liveUrl?: string;
    @IsOptional() @IsBoolean() featured?: boolean;
    @IsOptional() @IsBoolean() published?: boolean;
    @IsOptional() @IsDateString() startDate?: string;
    @IsOptional() @IsDateString() endDate?: string;
    @IsOptional() @IsNumber() sortOrder?: number;
    @IsOptional() @IsString() thumbnailUrl?: string;
}
