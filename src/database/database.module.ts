import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Job } from 'src/jobs/job.entity';
import { User } from 'src/users/user.entity';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }), // ✅ make sure env is loaded globally
        // In database.module.ts
        TypeOrmModule.forRootAsync({
            imports: [ConfigModule],
            useFactory: (configService: ConfigService) => ({
                type: 'postgres',
                url: configService.get<string>('DATABASE_URL'),
                // host: config.get<string>('DB_HOST'),
                // port: config.get<number>('DB_PORT'),
                // username: config.get<string>('DB_USERNAME'),
                // password: config.get<string>('DB_PASSWORD'),
                // database: config.get<string>('DB_NAME'),
                entities: [User, Job],
                synchronize: true,
                ssl: { rejectUnauthorized: false },
                extra: {
                    // Force IPv4 to avoid IPv6 issues
                    family: 4,
                },
            }),
            inject: [ConfigService],
        }),
    ],
})
export default class DatabaseModule { }
