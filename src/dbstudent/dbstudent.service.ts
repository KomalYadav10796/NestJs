import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Student, StudentDocument } from './student.schema';

@Injectable()
export class DbstudentService {
    constructor(@InjectModel(Student.name) private studentModel: Model<StudentDocument>){}


    async createStudent(data: Partial<Student>): Promise<Student> {
        const newStudent = new this.studentModel(data);
        return  await newStudent.save();
    }

    async getStudents() : Promise<Student[]>{
        return await this.studentModel.find().exec();
    }

    async getStudentById(id: string) : Promise<Student | null>{
        return await this.studentModel.findById(id).exec();
    } 

    async updateStudent(id: string , data : Partial<Student>) : Promise<Student | null>{
        return await this.studentModel.findByIdAndUpdate(id, data, {new: true}).exec();
    }

    async patchStudent(id: string , data : Partial<Student>) : Promise<Student | null>{
        return await this.studentModel.findByIdAndUpdate(id, data, {new: true}).exec();
    }
    async deleteStudent(id: string) : Promise<Student | null>{
        return await this.studentModel.findByIdAndDelete(id).exec();
    }
}
