import { Request, Response, NextFunction } from "express";
import {GetCustomerByWallet } from "../services/customer.service"
import {getCustomers} from "../services/customers.service";

export async function CustomerLookupByWalletHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try{
        const {wallet } = req.body;
        if(!wallet)
        {
            return res.status(400).json({error: "The wallet is required"});
        }
        
        const result = await GetCustomerByWallet({wallet});
        res.json(result);
    } catch (err)
    {
        next(err)
    }
}

export async function getCustomersHandler(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const input = req.query.input || "";
    const start = req.query.start || 0; 
    const countMode = req.query.count === "true";
    const result = await getCustomers(input as string, Number(start), countMode);
    res.json(result);
  } catch (err) {
    next(err);
  }
}