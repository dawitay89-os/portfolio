import { Module } from '@nestjs/common';
import { BlogController } from './blog.controller';
import { BlogService } from './blog.service';
import { UploadModule } from '../upload/upload.module';

@Module({ imports: [UploadModule], controllers: [BlogController], providers: [BlogService] })
export class BlogModule {}
