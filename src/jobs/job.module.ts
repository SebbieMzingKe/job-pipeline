import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Job } from './job.entity';
import { JobsService } from './job.service';
import { JobsController } from './job.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Job])],
    providers: [JobsService],
    controllers: [JobsController],
    exports: [JobsService],
})
export class JobsModule { }