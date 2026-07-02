import { Body, Controller, Get, Post } from '@nestjs/common';
import { ProductinfoService } from './productinfo.service';
import { Product } from './schemas/product.schema';

@Controller('productinfo')
export class ProductinfoController {
    constructor(private readonly productinfoService: ProductinfoService) {}

    @Post()
    async createProduct(@Body() product: Product): Promise<Product> {
        return this.productinfoService.createProduct(product);
    }

    @Get()
    async getProducts(): Promise<Product[]> {
        return this.productinfoService.getProducts();
    }
}
