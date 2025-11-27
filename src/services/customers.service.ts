import e from "express";
import prisma from "../config/prisma";
import { start } from "repl";

export interface LoginInput {
  email: string;
  password: string;
}
/**
 * @author Lars Visser
  * @function getCustomers 
  * @param input string to search customers by
  * @param startingPoint number to start the search from
  * @param count boolean to indicate if only the count is needed
  * @returns list of customers or count of customers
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