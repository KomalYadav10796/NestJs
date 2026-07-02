import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type UserDocument = AuthUser & Document;

@Schema({ collection: 'jwt_auth_users' })
export class AuthUser {
    @Prop({ required: true , unique: true })
    email: string;

    @Prop({ required: true })
    password: string;
}

export const UserSchema = SchemaFactory.createForClass(AuthUser);