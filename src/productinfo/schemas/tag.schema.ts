import { Prop } from '@nestjs/mongoose';

export class Tag{
    @Prop({required: true})
    name: string;

    @Prop({required: true})
    description: string;

    @Prop({required: true})
    color: string;
}