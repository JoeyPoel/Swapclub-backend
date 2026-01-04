import {Customer} from "@prisma/client";


export interface CustomerRepositoryInterface {
    getCustomerById(id: string): Promise<Customer | null>;
    getCustomerByEmail(email: string): Promise<Customer | null>;

    getCustomers(filters: any[], start?: number): Promise<Customer[]>;
    addCustomer(customerName: string, email: string, phoneNumber: string, walletNumber: string, passwordHash: string): Promise<Customer>;
    editCustomer(customerId: string, customerName: string, email: string, phoneNumber: string, walletNumber: string): Promise<Customer>;
    getCustomerCount(filters: any[]): Promise<number>;

}