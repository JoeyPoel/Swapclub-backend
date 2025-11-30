import { Request, Response, NextFunction } from "express";
import {GetCustomerByWallet } from "../services/customer.service"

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