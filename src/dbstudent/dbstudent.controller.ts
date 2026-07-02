import { Body, Controller, Post, Get, Param, Put, Patch , Delete } from '@nestjs/common';
import { DbstudentService } from './dbstudent.service';
import { Student } from './student.schema';

@Controller('dbstudent')
export class DbstudentController {
    constructor(private readonly dbstudentService: DbstudentService){}

    @Post()
    async createStudent(@Body() data: Partial<Student>): Promise<Student> {
        return await this.dbstudentService.createStudent(data);
    }

    @Get()
    async getStudents(): Promise<Student[]> {
        return await this.dbstudentService.getStudents();
    }

    @Get(':id')
    async getStudentById(@Param('id') id: string): Promise<Student | null> {
        return await this.dbstudentService.getStudentById(id);
    }

    @Put(':id')
    async updateStudent(@Param('id') id: string, @Body() data : Partial<Student>) : Promise<Student| null>{
    return await this.dbstudentService.updateStudent(id, data);
    }

    @Patch(':id')
    async patchStudent(@Param('id') id: string, @Body() data : Partial<Student>) : Promise<Student| null>{
    return await this.dbstudentService.patchStudent(id, data);
    }

    @Delete(':id')
    async deleteStudent(@Param('id') id: string) : Promise<Student| null>{
    return await this.dbstudentService.deleteStudent(id);
    }

}
