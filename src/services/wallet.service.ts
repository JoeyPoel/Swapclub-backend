import {WalletRepository} from "../repositories/wallet.repository";
import {Wallet} from "@prisma/client";
import {AppError} from "../errors/AppError";

const walletRepository = new WalletRepository();

export class WalletService {

    public async getWalletPointsById(id: string) {
        const wallet = await walletRepository.getWalletById(id);

        if (!wallet) {
            throw new AppError("Wallet not found", 404);
        }

        return wallet.points;
    }
}