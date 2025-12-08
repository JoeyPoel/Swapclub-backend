import {Customer} from "@prisma/client";


export interface CustomerRepositoryInterface {
    getCustomerById(id: string): Promise<Customer | null>;

    getCustomerByEmail(email: string): Promise<Customer | null>;
}