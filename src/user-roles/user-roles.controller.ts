import { Controller, Get, UseGuards } from '@nestjs/common';
import { Roles } from 'src/gurads/roles/roles.decorator';
import { Role } from 'src/gurads/roles/roles.enum';
import { RolesGuard } from 'src/gurads/roles/roles.guard';

@Controller('user-roles')
export class UserRolesController {
    @Get('admin-data')
    @UseGuards(RolesGuard)
    @Roles(Role.ADMIN)
    getAdminData()
    {
        return {message : 'only admin can access'}
    }
    @Get('user-data')
    getUserData()
    {return {message : 'anyone can access data'}}
    @Get()
    accessData(){
        return "hello";
    }
   
}
