import {WalletRepositoryInterface} from "./interfaces/wallet.repository.interface";
import {Wallet} from "@prisma/client";
import prisma from "../config/prisma";
import {InternalServerError} from "../errors/AppError";


export class WalletRepository implements WalletRepositoryInterface {

    public async getWalletById(id: string): Promise<Wallet | null> {
        try {
            return await prisma.wallet.findUnique({
                where: { walletNumber: id}
            });
        } catch (error) {
            throw new InternalServerError("Failed to retrieve wallet points!")
        }
    }

    public async getWalletWithPointActivities(walletNumber: string): Promise<Wallet | null> {
        return await prisma.wallet.findUnique({
            where : { walletNumber },
            include: {
                pointActivities: true
            }
        })
    }
}