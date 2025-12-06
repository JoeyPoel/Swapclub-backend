import e, { Request, Response, NextFunction } from "express";
import {GetCustomerByWallet, getCustomers, deleteCustomer} from "../services/customer.service"
import prisma from "../config/prisma";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import { env } from "process";

export async function CustomerLookupByWalletHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const walletNumber = req.query.walletNumber as string;

        if (!walletNumber) {
            return res.status(400).json({ error: "The walletNumber is required" });
        }

        const result = await GetCustomerByWallet({ walletNumber });
        res.json(result);
    } catch (err) {
        next(err);
    }
}


export async function getCustomersHandler(
  req: Request,
  res: Response,
) {
  try {
    const input = req.query.input || "";
    const start = req.query.start || 0; 
    const countMode = req.query.count === "true";
    const result = await getCustomers(input as string, Number(start), countMode);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "An error occurred while fetching customers." });
  }
}
export async function addCustomerHandler(
  req: Request,
  res: Response,
) {
  try {
    const { customerName, email, phoneNumber, walletNumber } = req.body;
    if (!customerName || !email || !phoneNumber || !walletNumber ) {
      return res.status(400).json({ error: "Name, email, phone number, and wallet number are required" });
    }
    const password = Math.random().toString(36).slice(-8); 
    const passwordHash = await bcrypt.hash(password, 10);

    const wallet = await addWallet(walletNumber);

    const newCustomer = await prisma.customer.create({
      data: {
                customerId: Math.random().toString(36), 
                email: email,
                phoneNumber: phoneNumber,
                customerName: customerName,
                passwordHash:  passwordHash,
                walletNumber: wallet.walletNumber,
            }
    });
    await sendWelcomeEmail(email, customerName, password);
    res.status(201).json(newCustomer); 
  } catch (err) { 
    console.error(err);
    res.status(500).json({ error: "An error occurred while adding the customer." });
  } 
}

export async function editCustomerHandler(
  req: Request,
  res: Response,
) {
  try {
    const { customerId, customerName, email, phoneNumber, walletNumber } = req.body;
    if (!customerId) {
      return res.status(400).json({ error: "Customer ID is required" });
    }
    const updatedCustomer = await prisma.customer.update({
      where: { customerId: customerId },
      data: {
        customerName: customerName,
        email: email,
        phoneNumber: phoneNumber,
        walletNumber: walletNumber,
      }
    });
    res.json(updatedCustomer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "An error occurred while updating the customer." });
  }
}

export async function deleteCustomerHandler(
  req: Request,
  res: Response,
) {
  try {
    const customerId = req.body.customerId as string;
    if (!customerId) {
      return res.status(400).json({ error: "Customer ID is required" });
    }
    await deleteCustomer(customerId);
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "An error occurred while deleting the customer." });
  }
}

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
      service: "gmail",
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
