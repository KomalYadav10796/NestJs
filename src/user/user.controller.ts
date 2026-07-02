import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './schemas/user.schema';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Post()
    async createUser(@Body() data: Partial<User>) : Promise<User> {
        return await this.userService.createUser(data);
    }

    @Get()
    async getUsers() : Promise<User[]> {
        return await this.userService.getUsers();
    }
}
