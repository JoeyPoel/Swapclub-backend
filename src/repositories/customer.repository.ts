import { CustomerRepositoryInterface } from "./interfaces/customer.repository.interface";
import { Customer } from "@prisma/client";
import prisma from "../config/prisma";
import { InternalServerError } from "../errors/AppError";

export class CustomerRepository implements CustomerRepositoryInterface {
  getCustomerByEmail(email: string): Promise<Customer | null> {
    try {
      return prisma.customer.findUnique({ where: { email: email } });
    } catch (error) {
      throw new InternalServerError("Failed to retrieve customer by email!");
    }
  }

  async getCustomerById(id: string): Promise<Customer | null> {
    try {
      return await prisma.customer.findUnique({ where: { customerId: id }, include: { wallet: true } });;
    } catch (error) {
      throw new InternalServerError(
        "Failed to retrieve customer by customerId!"
      );
    }
  }

  getCustomers(filters: any[], start: number = 0) { 
    try {
      const customers = prisma.customer.findMany({
        where: { OR: filters },
        skip: start,
        take: 5,
      });
      return customers;
    } catch (error) {
      throw new InternalServerError("Failed to retrieve customers!");
    }
  }
  getCustomerCount(filters: any[]): Promise<number> {
    try {
      return prisma.customer.count({ where: { OR: filters } });
    } catch (error) {
      throw new InternalServerError("Failed to retrieve customer count!");
    }
  }
  addCustomer(
    customerName: string,
    email: string,
    phoneNumber: string,
    walletNumber: string,
    passwordHash: string
  ) {
    try {
      const newCustomer = prisma.customer.create({
        data: {
          email: email,
          phoneNumber: phoneNumber,
          customerName: customerName,
          passwordHash: passwordHash,
          walletNumber: walletNumber,
        },
      });
      return newCustomer;
    } catch (error) {
      throw new InternalServerError("Failed to add customer!");
    }
  }
  editCustomer(
    customerId: string,
    customerName: string,
    email: string,
    phoneNumber: string,
    walletNumber: string
  ) {
    try {
      const updatedCustomer = prisma.customer.update({
        where: { customerId: customerId },
        data: {
          customerName: customerName,
          email: email,
          phoneNumber: phoneNumber,
          walletNumber: walletNumber,
        },
      });
      return updatedCustomer;
    } catch (error) {
      throw new InternalServerError("Failed to edit customer!");
    }
  }
  deleteCustomer(customerId: string) {
    try {
      return prisma.customer.delete({
        where: { customerId },
      });
    } catch (error) {
      throw new InternalServerError("Failed to delete customer!");
    }
  }
}
