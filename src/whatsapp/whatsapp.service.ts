import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';
import { Job } from 'src/jobs/job.entity';
import { User } from 'src/users/user.entity';

@Injectable()
export class WhatsAppService {
    private readonly token: string;
    private readonly phoneId: string;
    private readonly version: string;

    constructor(
        private configService: ConfigService,
        private httpService: HttpService,
    ) {
        this.token = this.configService.get<string>('WHATSAPP_TOKEN') || '';
        this.phoneId = this.configService.get<string>('WHATSAPP_PHONE_ID') || '';
        this.version = this.configService.get('WHATSAPP_VERSION') || 'v18.0'; // Use latest version as needed, e.g., 'v23.0' based on current docs
    }

    async sendJobAlert(user: User, jobs: Job[]): Promise<void> {
        const jobList = jobs.map(job => `
Title: ${job.title}
Company: ${job.company}
Field: ${job.field}
${job.salary ? `Salary: $${job.salary}` : ''}
Description: ${job.description}
        `).join('\n---\n');

        const message = `Hello ${user.name}!\nWe found ${jobs.length} new job(s) in your field: ${user.field}\n\n${jobList}\nBest regards,\nJob Pipeline Team`;

        const payload = {
            messaging_product: 'whatsapp',
            recipient_type: 'individual',
            to: user.phone, // Assumes international format, e.g., +1234567890
            type: 'text',
            text: {
                preview_url: false,
                body: message
            }
        };

        const url = `https://graph.facebook.com/${this.version}/${this.phoneId}/messages`;

        try {
            const response = await lastValueFrom(
                this.httpService.post(url, payload, {
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: `Bearer ${this.token}`,
                    },
                })
            );
            console.log(`WhatsApp message sent to ${user.phone}:`, response.data);
        } catch (error) {
            console.error(`Failed to send WhatsApp message to ${user.phone}:`, error.response?.data || error.message);
        }
    }
}