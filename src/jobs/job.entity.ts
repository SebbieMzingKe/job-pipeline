import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('jobs')
export class Job {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    title: string;

    @Column('text')
    description: string;

    @Column()
    company: string;

    @Column()
    field: string;

    @Column('decimal', { precision: 10, scale: 2, nullable: true })
    salary: number;

    @Column({ default: false })
    emailSent: boolean;

    @CreateDateColumn()
    createdAt: Date;
}