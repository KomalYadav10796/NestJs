import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    private products =[{

        id: 1,
        name: 'Product 1',
        price: 100,
        description: 'Product 1 description',
        image: 'Product 1 image',
        category: 'Product 1 category',
        quantity: 100,

    },
    {
        id: 2,
        name: 'Product 2',
        price: 200,
        description: 'Product 2 description',
        image: 'Product 2 image',
        category: 'Product 2 category',
        quantity: 200,
    },
    {
        id: 3,
        name: 'Product 3',
        price: 300,
        description: 'Product 3 description',
        image: 'Product 3 image',
        category: 'Product 3 category',
        quantity: 300,
    }
]

    getProducts() {
        return this.products;
    }

    getProductById(id: string) {
        const productId = parseInt(id, 10);
        return this.products.find(product => product.id === productId);
    }}