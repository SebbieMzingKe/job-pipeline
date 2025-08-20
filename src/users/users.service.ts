import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository } from 'typeorm';

export interface CreateUserDto {
    name: string;
    email: string;
    field: string;
    phone: string;
}

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>
    ) { }

    async create(createUserDto: CreateUserDto): Promise<User> {
        const user = this.usersRepository.create(createUserDto)
        return await this.usersRepository.save(user)
    }

    async findAll(): Promise<User[]> {
        return await this.usersRepository.find()
    }

    async findByField(field: string): Promise<User[]> {
        return await this.usersRepository.find({
            where: { field, isActive: true }
        })
    }

    async findOne(id: string): Promise<User | null> {
        return await this.usersRepository.findOne({ where: { id } })
    }
}