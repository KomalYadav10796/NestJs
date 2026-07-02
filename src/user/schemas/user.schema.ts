import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { Address } from "./address.schema";

@Schema()
export class User {
    @Prop({ required: true })
    name: string;
    @Prop({ required: true })
    email: string;
    @Prop({ required: true })
    password: string;
    @Prop({ type: Address })
    address: Address;
}

export const UserSchema = SchemaFactory.createForClass(User);