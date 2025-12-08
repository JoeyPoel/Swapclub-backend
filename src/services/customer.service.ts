import { response } from "express";
import prisma from "../config/prisma";
import {Customer} from "@prisma/client";
import {CustomerRepository} from "../repositories/customer.repository";
import {InternalServerError} from "../errors/AppError";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const customerRepository = new CustomerRepository();
export interface CustomerLookupByWalletInput {
  walletNumber: string;
}

export async function GetCustomerByWallet(input: CustomerLookupByWalletInput) {

    console.log("Input: ");
    console.log(input.walletNumber);
    const customer = await prisma.customer.findUnique({
        where: {walletNumber: input.walletNumber},
        include: {
            wallet: true,
        }
    });
    
    if(!customer)
    { 
        const error = new Error("No customer found by the given wallet");
        (error as any).status = 404;
        throw error;
    }
    
    return customer;
}
/**
 * @author Lars Visser
  * @function getCustomers 
  * @param input string to search customers by
  * @param startingPoint number to start the search from
  * @param count boolean to indicate if only the count is needed
  * @returns list of customers or count of customers
  * @function deleteCustomer
  * @param customerId string id of the customer to delete
  */
export async function getCustomers(input: string = "", start: number = 0, count: boolean = false) {
  const filters: any[] = [];

  filters.push({ customerId: input });
  filters.push({ customerName: { contains: input, mode: "insensitive" } });
  filters.push({ email: { contains: input, mode: "insensitive" } });
  const [day, month, year] = input.split('-').map(Number);
  if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
    const startDate = new Date(year, month - 1, day, 0, 0, 0);
    const endDate = new Date(year, month - 1, day, 23, 59, 59);
    filters.push({
      dateCreated: {
        gte: startDate,
        lte: endDate,
      },
    });
  }
  if (count) {
      const count = await prisma.customer.count({
      where: { OR: filters },
      skip: start,
    });
    return count;
  } else {
    const customers = await prisma.customer.findMany({
      where: { OR: filters },
      skip: start,
      take: 5,
    });
    return customers;
  }
}
export async function deleteCustomer(customerId: string) {
    await prisma.swap.deleteMany({
        where: { buyerId: customerId }
    });

    return prisma.customer.delete({
        where: { customerId }
    });
}

export const CustomerLogin = {
    login: async ({
                      email,
                      password,
                  }: {
        email: string;
        password: string;
    }): Promise<{ token: string; customer: Customer }> => {
        const customer = await customerRepository.getCustomerByEmail(email);

        if (!customer) {
            throw new InternalServerError("No customer found!");
        }

        // Compare bcrypt hashed password with plaintext
        const match = await bcrypt.compare(password, customer.passwordHash);

        if (!match) {
            throw new InternalServerError(
                "No customer found by the given password"
            );
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined in environment variables");
        }

        const token = jwt.sign(
            { id: customer.customerId },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return { token, customer };
    },

    getProfile: async (customerId: string): Promise<Customer | null> => {
        return await customerRepository.getCustomerById(customerId);
    },
};
