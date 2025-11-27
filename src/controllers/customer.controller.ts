import { Request, Response, NextFunction } from "express";
import {getCustomers} from "../services/customers.service";
/**
 * @author Lars Visser
 * @param req request data
 * @param res response
 * @param next Function express uses to move from one middleware handler to the next, here it passes the error to the errorhandler
 * @returns 
 */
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