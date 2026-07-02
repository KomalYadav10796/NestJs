import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { EmployeeInfoService } from './employee-info.service';
import { EmployeeInfo } from './schemas/employee.schema';

@Controller('employee-info')
export class EmployeeInfoController {
    constructor(private readonly employeeInfoService: EmployeeInfoService) {}

    @Post()
    async createEmployee(@Body() employee: any): Promise<EmployeeInfo> {
        return this.employeeInfoService.createEmployee(employee);
    }

    @Get()
    async getEmployees(): Promise<EmployeeInfo[]> {
        return this.employeeInfoService.getEmployees();
    }

    @Get(':id')
    async getEmployeeById(@Param('id') id: string): Promise<EmployeeInfo | null> {
        return this.employeeInfoService.getEmployeeById(id);
    }
}
