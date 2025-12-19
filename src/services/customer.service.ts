import prisma from "../config/prisma";
import {Customer} from "@prisma/client";
import {CustomerRepository} from "../repositories/customer.repository";
import {InternalServerError, NotFoundError} from "../errors/AppError";
import bcrypt from "bcryptjs";
import { createJWT } from "../middlewares/jwt";
import nodemailer from "nodemailer";
import { Actor } from "../types/actor";
import {CustomerProfileDto, CustomerWithWallet, toCustomerProfileDto} from "../dto/customer.profile.dto";
import {randomUUID} from "node:crypto";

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
  return customerRepository.getCustomers(count, filters, start);
}
export async function addCustomer(customerName: string, email: string, phoneNumber: string, walletNumber: string) {
  inputCheck(customerName, email, phoneNumber, walletNumber);
  const password = Math.random().toString(36).slice(-8);
  const passwordHash = await bcrypt.hash(password, 10);

  const wallet = await addWallet(walletNumber);

  const newCustomer = customerRepository.addCustomer(customerName, email, phoneNumber, wallet.walletNumber, passwordHash);
  await sendWelcomeEmail(email, customerName, password);
  return newCustomer;

}

export async function newAddCustomer(
    customerName: string,
    email: string,
    password: string,
    phoneNumber?: string | null
) {
    await newInputCheck(customerName, email, password);

    const passwordHash = await bcrypt.hash(password, 10);

    const walletNumber = randomUUID();

    const wallet = await addWallet(walletNumber);

    const newCustomer = await customerRepository.newAddCustomer(
        customerName,
        email,
        phoneNumber ?? null,
        wallet.walletNumber,
        passwordHash
    );

    await sendWelcomeEmail(email, customerName, password);

    return newCustomer;
}
export async function editCustomer(customerId: string, customerName: string, email: string, phoneNumber: string, walletNumber: string) {
  inputCheck(customerName, email, phoneNumber, walletNumber);
  return customerRepository.editCustomer(customerId, customerName, email, phoneNumber, walletNumber);
}
export async function deleteCustomer(customerId: string) {
  return customerRepository.deleteCustomer(customerId);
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
            type: Actor.CUSTOMER,
            email: customer.email,
        })

        return { token, customer };
    },

    getProfile: async (customerId: string): Promise<CustomerProfileDto> => {
        const customer: CustomerWithWallet | null = await customerRepository.getCustomerById(customerId);

        if (!customer) {
            throw new NotFoundError("No customer found");
        }

        return toCustomerProfileDto(customer);
    },
};

async function addWallet(walletNumber: string) {
    try {
      const existingWallet = await prisma.wallet.findUnique({ where: { walletNumber: walletNumber } });
      if (existingWallet) {
          return existingWallet;
      }
      return prisma.wallet.create({ data: { walletNumber: walletNumber, points: 0 } });
    } catch (error) {
      throw new Error("Failed to create wallet: " + (error as Error).message);
    }
}

async function sendWelcomeEmail(
  email: string,
  customerName: string,
  password: string
) {
  try {
    const changePasswordLink = "https://swapclub.com/change-password";

    const transporter = nodemailer.createTransport({
      service: email.split("@")[1],
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    const info = await transporter.sendMail({
      from: `"Swapclub Noreply" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Welcome to Swapclub ${customerName}`,
      text: `Your account has been created. Your temporary password is: ${password}\n
      Please change your password after logging in or following this link: ${changePasswordLink}.`,
      html: `<b>Your account has been created. Your temporary password is: ${password}</b>
      <p>Please change your password after logging in or following this link: 
      <a href="${changePasswordLink}">${changePasswordLink}</a></p>`,
        });

    console.log("Message sent:", info.messageId);
  } catch (error) {
    console.error("Error sending welcome email:", (error as Error).message);
  }
}
async function inputCheck(customerName: string, email: string, phoneNumber: string, walletNumber: string) {
  if (!customerName || !email || !walletNumber ) {
    throw new Error("Name, email, phone number, and wallet number are required");
  }
  if (customerName.length < 3 || !/^[a-zA-Z]+( [a-zA-Z]+)+$/.test(customerName.trim())) {
    throw new Error("Please enter a valid customer name (first and last name).");
  }
  if (!/^\+?[0-9 \-]{0,14}$/.test(phoneNumber)) {
    throw new Error("Phone number must be a valid phone number");
  }
  //Should be more advanced email validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Invalid email format");
  }
  if (!/^[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}$/.test(walletNumber)) {
    throw new Error("Invalid wallet number format");
  }
}

async function newInputCheck(
    customerName: string,
    email: string,
    password: string,
    phoneNumber?: string | null
) {
    if (!customerName || !email || !password) {
        throw new Error("Name, email and password are required");
    }

    if (customerName.length < 3) {
        throw new Error("Customer name must be at least 3 characters");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error("Invalid email format");
    }

    if (password.length < 8) {
        throw new Error("Password must be at least 8 characters");
    }

    if (phoneNumber && !/^\+?[0-9 \-]{6,14}$/.test(phoneNumber)) {
        throw new Error("Phone number must be a valid phone number");
    }
}

