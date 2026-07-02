import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Tag } from './tag.schema';

export type ProductDocument = HydratedDocument<Product>;

@Schema({ timestamps: true })
export class Product {
    @Prop({required: true})
    name: string;

    @Prop({required: true})
    description: string;

    @Prop({type: [Tag]})
    tags: Tag[];
}

export const ProductSchema = SchemaFactory.createForClass(Product);