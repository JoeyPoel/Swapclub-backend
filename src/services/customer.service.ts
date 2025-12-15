import prisma from "../config/prisma";
import {Customer} from "@prisma/client";
import {CustomerRepository} from "../repositories/customer.repository";
import {InternalServerError} from "../errors/AppError";
import bcrypt from "bcryptjs";
import { createJWT } from "../middlewares/auth";

const customerRepository = new CustomerRepository();
export interface CustomerLookupByWalletInput {
  wallet: string;
}

export async function GetCustomerByWallet(input: CustomerLookupByWalletInput) {

    console.log("Input: ");
    console.log(input.wallet);
    const customer = await prisma.customer.findUnique({
        where: {walletNumber: input.wallet},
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

        const token = createJWT({
            sub: customer.customerId,
            type: "customer",
            email: customer.email,
        })

        return { token, customer };
    },

    getProfile: async (customerId: string): Promise<Customer | null> => {
        return await customerRepository.getCustomerById(customerId);
    },
};
