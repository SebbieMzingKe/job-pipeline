import { Module } from '@nestjs/common';
import { EmailModule } from 'src/email/email.module';
import { JobsModule } from 'src/jobs/job.module';
import { UsersModule } from 'src/users/users.module';
import { CronService } from './cron.service';
import { WhatsAppModule } from 'src/whatsapp/whatsapp.module';

@Module({
  imports: [UsersModule, JobsModule, EmailModule, WhatsAppModule],
  providers: [CronService],
})
export class CronModule {}
