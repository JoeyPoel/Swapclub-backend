import {CustomerRepositoryInterface} from "./interfaces/customer.repository.interface";
import {Customer} from "@prisma/client";
import prisma from "../config/prisma";
import {InternalServerError} from "../errors/AppError";

export class CustomerRepository implements CustomerRepositoryInterface {
    getCustomerByEmail(email: string): Promise<Customer | null> {
        try {
            return prisma.customer.findUnique({where: {email: email}})
        } catch (error) {
            throw new InternalServerError("Failed to retrieve customer by email!")
        }
    }

    getCustomerById(id: string): Promise<Customer | null> {
        try {
            return prisma.customer.findUnique({where: {customerId: id}})
        } catch (error) {
            throw new InternalServerError("Failed to retrieve customer by customerId!")
        }
    }

}