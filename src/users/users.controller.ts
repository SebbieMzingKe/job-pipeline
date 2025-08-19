import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { UsersService } from "./users.service";
import type { CreateUserDto } from "./users.service";
import { User } from "./user.entity";

@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }


    @Post('subscribe')
    async subscribe(@Body() createUserDto: CreateUserDto): Promise<User> {
        return await this.usersService.create(createUserDto)
    }

    @Get()
    async findAll(): Promise<User[]> {
        return await this.usersService.findAll()
    }


    @Get(':id')
    async findOne(@Param('id') id: string): Promise<User | null> {
        return await this.usersService.findOne(id)
    }


    @Get('field/:field')
    async findByField(@Param('field') field: string): Promise<User[]> {
        return await this.usersService.findByField(field)
    }
}
