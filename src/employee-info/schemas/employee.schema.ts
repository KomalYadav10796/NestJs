import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Schema as MongooseSchema, Document } from "mongoose";
import { Profile } from "./profile.schema";

@Schema({ timestamps: true })
export class EmployeeInfo extends Document {
    @Prop({required: true})
    name: string;
    @Prop({required: true})
    email: string;
    @Prop({required: true})
    phone: string;
    @Prop({ type : MongooseSchema.Types.ObjectId, ref: 'Profile' })
    profile: Profile;
}

export const EmployeeSchema = SchemaFactory.createForClass(EmployeeInfo);