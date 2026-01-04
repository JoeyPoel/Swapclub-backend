import { NextFunction, Request, Response } from "express";
import { SwapService } from "../services/swap.service";
import { UUID } from "crypto";

export class SwapController {
  private swapService: SwapService;

  constructor(swapService: SwapService) {
    this.swapService = swapService;
  }
  public getSwapHistoryOfCustomer = async (
    req: Request,
    res: Response,
    next: NextFunction
    ): Promise<void> => {
        try {
            const customerId = req.params.customerId as string;
            const swapHistory = await this.swapService.getSwapHistoryOfCustomer(customerId);
            res.status(200).json(swapHistory);
        } catch (error) {
            next(error);
        }       
    };
}
