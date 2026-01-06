import {WalletRepository} from "../repositories/wallet.repository";
import {Wallet} from "@prisma/client";
import {AppError} from "../errors/AppError";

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
}