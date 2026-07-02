import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ProjectDocument = HydratedDocument<Project>;

@Schema({ timestamps: true })
export class Project {
    @Prop({required: true})
    name: string;
    @Prop({required: true})
    description: string;
    @Prop({type: [{type: Types.ObjectId, ref: 'Developer'}]})
    developers: Types.ObjectId[];
}

export const ProjectSchema = SchemaFactory.createForClass(Project);

