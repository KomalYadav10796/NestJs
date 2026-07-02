import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({ timestamps: true })
export class Profile extends Document {
    @Prop({required: true})
    age: number;
    @Prop({required: true})
    gender: string;
    @Prop({required: true})
    email: string;
    @Prop({required: true})
    phone: string;
    @Prop({required: true})
    qualification: string;
}

export const ProfileSchema = SchemaFactory.createForClass(Profile);
