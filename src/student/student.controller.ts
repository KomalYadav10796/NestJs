import { Controller, Get, Param, Post, Body, Put, Delete, Patch } from '@nestjs/common';
import { StudentService } from './student.service';

interface Student {
    id: number;
    name: string;
    email: string;
}

@Controller('student')
export class StudentController {
    constructor(private readonly studentService: StudentService) {}

    @Get()
    getStudents() {
        return this.studentService.getStudents();
    }

    @Get(':id')
    getStudentById(@Param('id') id: string) {
        return this.studentService.getStudentById(id);
    }

    @Post()
    createStudent(@Body() student: Student) {
        return this.studentService.createStudent(student);
    }

    @Put(':id')
    updateStudent(@Param('id') id: string, @Body() student: Student) {
        return this.studentService.updateStudent(id, student);
    }

    @Delete(':id')
    deleteStudent(@Param('id') id: string) {
        return this.studentService.deleteStudent(id);
    }

    @Patch(':id')
    patchStudent(@Param('id') id: string, @Body() student: Student) {
        return this.studentService.patchStudent(id, student);
    }
}
