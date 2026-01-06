import e, { Request, Response, NextFunction } from "express";
import {
    GetCustomerByWallet,
    getCustomers,
    deleteCustomer,
    addCustomer,
    editCustomer,
    newAddCustomer
} from "../services/customer.service"
import { WalletService } from "../services/wallet.service";
import { WalletRepository } from "../repositories/wallet.repository";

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

const walletRepository = new WalletRepository();
const walletService = new WalletService(walletRepository);

export async function getCustomersHandler(
  req: Request,
  res: Response,
) {
  try {
    const input = req.query.input || "";
    const start = req.query.start || 0; 
    const countMode = req.query.count === "true";
    const result = await getCustomers(input as string, Number(start), countMode);
     if (Array.isArray(result)) {
      for (const customer of result) {
        const points = await walletService.getWalletPointsById(customer.walletNumber);
        (customer as any).points = points ?? 0; // add the field safely
      }
    } else {
      console.log("Count:", result);
    }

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
    const result = await addCustomer(customerName, email, phoneNumber, walletNumber);
    res.status(201).json(result); 
  } catch (err) { 
    console.error(err);
    res.status(500).json({ error: "An error occurred while adding the customer." });
  } 
}

export async function newAddCustomerHandler(
    req: Request,
    res: Response,
) {
    try {
        const { customerName, email, password, phoneNumber  } = req.body;
        console.log(customerName, email, password);
        if (!customerName || !email || !password) {
            return res.status(400).json({ error: "Name, email, password is required" });
        }
        const result = await newAddCustomer(customerName, email, password, phoneNumber);
        res.status(201).json(result);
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
    const updatedCustomer = await editCustomer(customerId, customerName, email, phoneNumber, walletNumber);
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