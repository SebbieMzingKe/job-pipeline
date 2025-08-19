import { Module } from "@nestjs/common";
import { EmailModule } from "src/email/email.module";
import { JobsModule } from "src/jobs/job.module";
import { UsersModule } from "src/users/users.module";
import { CronService } from "./cron.service";

@Module({
imports: [UsersModule, JobsModule, EmailModule],
providers: [CronService]
})

export class CronModule { }