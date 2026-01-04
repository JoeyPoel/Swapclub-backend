import e, { Request, Response, NextFunction } from "express";
import {GetCustomerByWallet, CustomerService} from "../services/customer.service"
import { WalletService } from "../services/wallet.service";

const walletService = new WalletService();
export class CustomerController {
    constructor(
        private customerService: CustomerService
    ) {}

public getCustomersHandler = async (
  req: Request,
  res: Response,
) =>{
  try {
    const input = req.query.input || "";
    const start = req.query.start || 0; 
    const result = await this.customerService.getCustomers(input as string, Number(start));
     if (Array.isArray(result)) {
      for (const customer of result) {
        const points = await walletService.getWalletPointsById(customer.walletNumber);
        (customer as any).points = points ?? 0; 
      }
    }

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "An error occurred while fetching customers." });
  }
}
public getCustomerCountHandler = async (
  req: Request,
  res: Response,
) => {
  try {
    const input = req.query.input || "";
    const count = await this.customerService.getCustomerCount(input as string);
    res.json({ count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "An error occurred while fetching customer count." });
  }
}
public CustomerLookupByWalletHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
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
  public addCustomerHandler = async (
    req: Request,
    res: Response,
  ) => {
    try {
      const { customerName, email, phoneNumber, walletNumber } = req.body;
      if (!customerName || !email || !phoneNumber || !walletNumber ) {
        return res.status(400).json({ error: "Name, email, phone number, and wallet number are required" });
      }
      const result = await this.customerService.addCustomer(customerName, email, phoneNumber, walletNumber);
      res.status(201).json(result); 
    } catch (err) { 
      console.error(err);
      res.status(500).json({ error: "An error occurred while adding the customer." });
    } 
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

  public editCustomerHandler = async (
    req: Request,
    res: Response,
  ) => {
    try {
      const { customerId, customerName, email, phoneNumber, walletNumber } = req.body;
      if (!customerId) {
        return res.status(400).json({ error: "Customer ID is required" });
      }
      const updatedCustomer = await this.customerService.editCustomer(customerId, customerName, email, phoneNumber, walletNumber);
      res.json(updatedCustomer);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "An error occurred while updating the customer." });
    }
  }

  public deleteCustomerHandler = async (
    req: Request,
    res: Response,
  ) => {
    try {
      const customerId = req.body.customerId as string;
      if (!customerId) {
        return res.status(400).json({ error: "Customer ID is required" });
      }
      await this.customerService.deleteCustomer(customerId);
      res.status(204).send();
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "An error occurred while deleting the customer." });
    }
  }
}