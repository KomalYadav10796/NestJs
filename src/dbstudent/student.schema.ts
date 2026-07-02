import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type StudentDocument = HydratedDocument<Student>;

@Schema({
    timestamps: true,
})
export class Student {
    @Prop({ required: true })
    name: string;
    @Prop({ required: true })
    email: string;
    @Prop({ required: true })
    age: number;
    @Prop({ required: true })
    gender: string;
    @Prop({ required: true })
    phone: string;
    @Prop()
    address: string;
}

export const StudentSchema = SchemaFactory.createForClass(Student);