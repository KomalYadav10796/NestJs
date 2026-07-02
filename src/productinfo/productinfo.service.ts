import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product } from './schemas/product.schema';
import { Model } from 'mongoose';

@Injectable()
export class ProductinfoService {
    constructor(@InjectModel(Product.name) private productModel: Model<Product>) {}

    async createProduct(product: Product): Promise<Product> {
        const newProduct = new this.productModel(product);
        return newProduct.save();
    }

    async getProducts(): Promise<Product[]> {
        return this.productModel.find();
    }
}
