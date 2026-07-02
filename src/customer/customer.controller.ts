import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { CustomerService } from './customer.service';
import { CreateCustomerDto } from './dto/create-customer-dto';

@Controller('customer')
export class CustomerController {
    constructor(private readonly customerService: CustomerService) {}

    @Get()
    getAllCustomers() {
        return this.customerService.getAllCustomers();
    }

    @Get(':id')
    getCustomerById(@Param('id') id: string) {
        return this.customerService.getCustomerById(id);
    }

    @Post()
    createCustomer(@Body() createCustomerDto: CreateCustomerDto) {
        return this.customerService.createCustomerdTO(createCustomerDto);
    }
}
