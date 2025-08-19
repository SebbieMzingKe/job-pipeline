import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Job } from './job.entity';

export interface CreateJobDto {
    title: string;
    description: string;
    company: string;
    field: string;
    salary?: number;
}

@Injectable()
export class JobsService {
    constructor(
        @InjectRepository(Job)
        private jobsRepository: Repository<Job>,
    ) { }

    async create(createJobDto: CreateJobDto): Promise<Job> {
        const job = this.jobsRepository.create(createJobDto);
        return await this.jobsRepository.save(job);
    }

    async findAll(): Promise<Job[]> {
        return await this.jobsRepository.find();
    }

    async findUnsentJobs(): Promise<Job[]> {
        return await this.jobsRepository.find({
            where: { emailSent: false }
        });
    }

    async markAsSent(jobIds: string[]): Promise<void> {
        await this.jobsRepository.update(jobIds, { emailSent: true });
    }
}