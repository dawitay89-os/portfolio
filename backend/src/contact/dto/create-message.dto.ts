import { IsString, IsEmail, IsOptional, MinLength, MaxLength } from 'class-validator';

export class CreateMessageDto {
  @IsString() @MinLength(2) @MaxLength(100) name: string;
  @IsEmail() email: string;
  @IsOptional() @IsString() subject?: string;
  @IsString() @MinLength(10) @MaxLength(5000) message: string;
  @IsOptional() @IsString() phone?: string;
}
