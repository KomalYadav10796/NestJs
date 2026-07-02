import { Injectable } from '@nestjs/common';

@Injectable()
export class EmployeeService {
    private employees = [
        {
            id: 1,
            name: 'John Doe',
            email: 'john.doe@example.com',
        },
        {
            id: 2,
            name: 'Jane Doe',
            email: 'jane.doe@example.com',
        },
    ];

    getEmployees() {
        return this.employees;
    }

    getEmployeeById(id: string) {
        const employeeId = parseInt(id, 10);
        return this.employees.find(employee => employee.id === employeeId);
    }
}