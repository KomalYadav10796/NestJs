import { Injectable } from '@nestjs/common';
import { Customer } from './interfaces/customer-interface';
import { CreateCustomerDto } from './dto/create-customer-dto';

@Injectable()
export class CustomerService {
    private customers: Customer[] = []

    getAllCustomers() {
        return this.customers;
    }

    getCustomerById(id: string) {
        return this.customers.find(customer => customer.id === parseInt(id, 10));
    }

    createCustomer(customer: Customer) {
        this.customers.push(customer);
    }

    updateCustomer(id: string, customer: Customer) {
        this.customers[parseInt(id, 10)] = customer;
    }
    createCustomerdTO(createCustomerDto: CreateCustomerDto) : Customer {
        const customer: Customer = {
            id: this.customers.length + 1,
            ...createCustomerDto,
        }
        this.customers.push(customer);
        return customer;
    }
}
