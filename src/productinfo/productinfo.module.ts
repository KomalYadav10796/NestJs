import { Module } from '@nestjs/common';
import { ProductinfoService } from './productinfo.service';
import { ProductinfoController } from './productinfo.controller';
import { Product, ProductSchema } from './schemas/product.schema';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }])],
  providers: [ProductinfoService],
  controllers: [ProductinfoController]
})
export class ProductinfoModule {}
