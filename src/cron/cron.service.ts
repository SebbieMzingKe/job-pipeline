import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { EmailService } from 'src/email/email.service';
import { JobsService } from 'src/jobs/job.service';
import { UsersService } from 'src/users/users.service';
import { WhatsAppService } from 'src/whatsapp/whatsapp.service';

@Injectable()
export class CronService {
    private readonly logger = new Logger(CronService.name);

    constructor(
        private usersService: UsersService,
        private jobsService: JobsService,
        private emailService: EmailService,
        private whatsappService: WhatsAppService,
    ) { }

    @Cron('*/5 * * * *')
    async handleJobAlertCron() {
        this.logger.log('Running job email cron...');

        try {
            const unsentJobs = await this.jobsService.findUnsentJobs();

            if (unsentJobs.length === 0) {
                this.logger.log('No new jobs to send');
                return;
            }

            this.logger.log(`Found ${unsentJobs.length} unsent jobs`);

            const jobsByField = unsentJobs.reduce((acc, job) => {
                if (!acc[job.field]) {
                    acc[job.field] = []
                }
                acc[job.field].push(job)
                return acc
            }, {} as Record<string, typeof unsentJobs>)

            for (const [field, jobs] of Object.entries(jobsByField)) {
                const users = await this.usersService.findByField(field)

                this.logger.log(`sending ${jobs.length} jobs to ${users.length} users in ${field} field`)

                for (const user of users) {
                    await this.emailService.sendJobAlert(user, jobs)
                    await this.whatsappService.sendJobAlert(user, jobs)
                }
            }

            const jobIds = unsentJobs.map(job => job.id)

            await this.jobsService.markAsSent(jobIds)

            this.logger.log('job alert completed successfully')


        } catch (error) {
            this.logger.error('error in job alert cron', error)
        }
    }
}