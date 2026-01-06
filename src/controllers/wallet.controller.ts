import {WalletService} from "../services/wallet.service";
import {NextFunction, Request, Response} from "express";

export class WalletController {
    constructor(
        private walletService: WalletService
    ) {}

    public async getWalletPointsById(req: Request, res: Response, next: NextFunction) {
        try {
            const walletNumber = req.params.walletNumber;

            const points = await this.walletService.getWalletPointsById(walletNumber);

            res.json({ points })
        } catch (error) {
            next(error);
        }
    }

    public async getWalletPointsByCustomerId(customerId: string) {
        return await this.walletService.getWalletPointsById(customerId);
    }

    public async getWalletStatsById(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const walletNumber: string = req.query.walletNumber as string;

            const walletStats = await this.walletService.getWalletStatsById(walletNumber)

            res.status(200).json(walletStats);
        } catch (error) {
            next(error);
        }
    }
}