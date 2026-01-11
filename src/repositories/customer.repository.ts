import {CustomerRepositoryInterface} from "./interfaces/customer.repository.interface";
import {Customer} from "@prisma/client";
import prisma from "../config/prisma";
import {InternalServerError} from "../errors/AppError";
import {CustomerWithWallet} from "../dto/customer.profile.dto";

export class CustomerRepository implements CustomerRepositoryInterface {
    getCustomerByEmail(email: string): Promise<Customer | null> {
        try {
            return prisma.customer.findUnique({where: {email: email}})
        } catch (error) {
            throw new InternalServerError("Failed to retrieve customer by email!")
        }
    }

    getCustomerById(id: string): Promise<CustomerWithWallet | null> {
        try {
            return prisma.customer.findUnique({
                where: {customerId: id},
                include: {
                    wallet: true,
                    eventActivities: {
                        include: {
                            event: true,
                            itemsContributed: true,
                            itemsClaimed: true,
                        }
                    }
                },
            })
        } catch (error) {
            throw new InternalServerError("Failed to retrieve customer by customerId!")
        }
    }

    async getCustomers(count: boolean, filters: any[], start: number = 0) {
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
    async addCustomer(customerName: string, email: string, phoneNumber: string, walletNumber: string, passwordHash: string) {
  const newCustomer = await prisma.customer.create({
    data: {
      email: email,
      phoneNumber: phoneNumber,
      customerName: customerName,
      passwordHash:  passwordHash,
      walletNumber: walletNumber,
    }
  });
  return newCustomer;
}
async newAddCustomer(
    customerName: string,
    email: string,
    phoneNumber: string | null,
    walletNumber: string,
    passwordHash: string
) {
    return await prisma.customer.create({
            data: {
                customerName: customerName,
                email: email,
                phoneNumber: phoneNumber,
                walletNumber: walletNumber,
                passwordHash: passwordHash,
            }
        });
}

async editCustomer(customerId: string, customerName: string, email: string, phoneNumber: string, walletNumber: string) {
  const updatedCustomer = await prisma.customer.update({
    where: { customerId: customerId },
    data: {
      customerName: customerName,
      email: email,
      phoneNumber: phoneNumber,
      walletNumber: walletNumber,
    }
  });
  return updatedCustomer;
}
    async deleteCustomer(customerId: string) {
  await prisma.swap.deleteMany({
    where: { buyerId: customerId }
  });
  return prisma.customer.delete({
    where: { customerId }
  });
}
}