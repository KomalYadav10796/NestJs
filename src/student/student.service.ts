import { Injectable } from '@nestjs/common';

interface Student {
    id: number;
    name: string;
    email: string;
}

@Injectable()
export class StudentService {
    private students = [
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
        {
            id: 3,
            name: 'Jim Doe',
            email: 'jim.doe@example.com',
        },
    ];

    getStudents() {
        return this.students;
    }

    getStudentById(id: string) {
        const studentId = parseInt(id, 10);
        return this.students.find(student => student.id === studentId);
    }
    createStudent(student: Student) {
        this.students.push(student);
    }
    updateStudent(id: string, student: Student) {
        const studentId = parseInt(id, 10);
        this.students[studentId] = student;
    }
    deleteStudent(id: string) {
        const studentId = parseInt(id, 10);
        this.students.splice(studentId, 1);
    }
    patchStudent(id: string, student: Student) {
        const studentId = parseInt(id, 10);
        this.students[studentId] = { ...this.students[studentId], ...student };
    }
}
