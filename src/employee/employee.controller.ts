import { Controller , Get, Param} from '@nestjs/common';
import { EmployeeService } from './employee.service';

@Controller('employee')
export class EmployeeController {
    constructor(private readonly employeeService: EmployeeService) {}

    @Get()
    getEmployees() {
        return this.employeeService.getEmployees();
    }

    @Get(':id')
    getEmployeeById(@Param('id') id: string) {
        console.log('Getting employee with id:', id);
        const result = this.employeeService.getEmployeeById(id);
        console.log('Result:', result);
        return result;
    }
}
