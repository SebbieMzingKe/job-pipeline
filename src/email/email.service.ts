import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as nodemailer from 'nodemailer'
import { Job } from "src/jobs/job.entity";
import { User } from "src/users/user.entity";

@Injectable()
export class EmailService {
    private transporter: nodemailer.Transporter

    constructor(private configService: ConfigService) {
        this.transporter = nodemailer.createTransport({
            host: this.configService.get('EMAIL_HOST'),
            port: this.configService.get('EMAIL_PORT'),
            secure: false,
            auth: {
                user: this.configService.get('EMAIL_USER'),
                pass: this.configService.get('EMAIL_PASS'),
            },
        })
    }

    async sendJobAlert(user: User, jobs: Job[]): Promise<void> {
        const jobList = jobs.map(job => `
            <div style="border: 1px solid #ddd; padding: 15px; margin: 10px 0;">
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Field:</strong> ${job.field}</p>
            ${job.salary ? `<p><strong>Salary:</strong> $${job.salary}</p>` : ''}
            <p>${job.description}</p>
            </div>
            `).join('')

        const mailOptions = {
            from: this.configService.get('EMAIL_USER'),
            to: user.email,
            subject: `New job opportunities in ${user.field}`,
            html: `
                <h1>Hello ${user.name}!</h1>
                <p>We found ${jobs.length} new job(s) in your field: <strong>${user.field}</strong></p>
                ${jobList}
                <p>Best regards,<br>Job Pipeline Team</p>
                `,
        }

        try {
            await this.transporter.sendMail(mailOptions)
        } catch (e) {
            console.error(`failed to send email to ${user.email}:`, e)
        }
    }
}