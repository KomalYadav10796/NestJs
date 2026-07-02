import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { EmployeeInfo } from './schemas/employee.schema';
import { Model } from 'mongoose';
import { Profile } from './schemas/profile.schema';

@Injectable()
export class EmployeeInfoService {
    constructor(
        @InjectModel(EmployeeInfo.name) private employeeModel: Model<EmployeeInfo>,
        @InjectModel(Profile.name) private profileModel: Model<Profile>,
    ) {}

    async createEmployee(employee: any): Promise<EmployeeInfo> {
        console.log('Employee data received:', JSON.stringify(employee, null, 2));
        
        // First, create the profile
        const profile = new this.profileModel(employee.profile);
        const savedProfile = await profile.save();
        console.log('Profile saved with ID:', savedProfile._id);
        
        // Then create employee with profile reference
        const employeeData = {
            name: employee.name,
            email: employee.email,
            phone: employee.phone,
            profile: savedProfile._id
        };
        console.log('Creating employee with data:', JSON.stringify(employeeData, null, 2));
        
        const newEmployee = new this.employeeModel(employeeData);
        return newEmployee.save();
    }

    async getEmployees(): Promise<EmployeeInfo[]> {
        return this.employeeModel.find().populate('profile').exec();
    }

    async getEmployeeById(id: string): Promise<EmployeeInfo | null> {
        return this.employeeModel.findById(id).populate('profile').exec();
    }
    
    
}
