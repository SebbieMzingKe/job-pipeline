import { Controller, Get, Post, Body } from '@nestjs/common';
import { Job } from './job.entity';
import { JobsService } from './job.service';
import type { CreateJobDto } from './job.service';

@Controller('jobs')
export class JobsController {
    constructor(private readonly jobsService: JobsService) { }

    @Post()
    async create(@Body() createJobDto: CreateJobDto): Promise<Job> {
        return await this.jobsService.create(createJobDto);
    }

    @Get()
    async findAll(): Promise<Job[]> {
        return await this.jobsService.findAll();
    }
}