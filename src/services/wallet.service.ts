import {WalletRepository} from "../repositories/wallet.repository";
import {Wallet} from "@prisma/client";
import {AppError, BadRequestError, NotFoundError} from "../errors/AppError";

export class WalletService {
    constructor(
        private walletRepository: WalletRepository
    ) {}

    public async getWalletPointsById(id: string) {
        const wallet = await this.walletRepository.getWalletById(id);

        if (!wallet) {
            throw new AppError("Wallet not found", 404);
        }

        return wallet.points;
    }

    public async getWalletStatsById(walletNumber: string) {
        if (!walletNumber) {
            throw new BadRequestError("Wallet number is required");
        }

        const wallet =  await this.walletRepository.getWalletWithPointActivities(walletNumber);

        if (!wallet) {
            throw new NotFoundError("Wallet not found.")
        }

        return wallet;
    }
}