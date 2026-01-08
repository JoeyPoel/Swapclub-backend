import { WalletStats } from "../dto/wallet/wallet.stats";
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

    /**
     * Controls a request for retrieving the wallet stats by walletNumber.
     * @param req the request object.
     * @param res the response object.
     * @param next passes control to the next middleware.
     * @author Rowen Zaal.
     */
    public async getWalletStatsById(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const walletNumber: string = req.query.walletNumber as string;

            const walletStats: WalletStats = await this.walletService.getWalletStatsById(walletNumber)

            res.status(200).json(walletStats);
        } catch (error) {
            next(error);
        }
    }
}