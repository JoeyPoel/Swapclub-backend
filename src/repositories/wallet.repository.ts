import {WalletRepositoryInterface} from "./interfaces/wallet.repository.interface";
import {Wallet} from "@prisma/client";
import prisma from "../config/prisma";
import {InternalServerError} from "../errors/AppError";
import { WalletStatsReadModel } from "../dto/wallet/wallet.stats.read.model";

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

    /**
     * Retrieves a wallet with only the data required to calculate wallet statistics.
     * @param walletNumber is the unique wallet id.
     * @author Rowen Zaal.
     */
    public async findWalletWithActivitiesForStats(walletNumber: string): Promise<WalletStatsReadModel | null> {
        return await prisma.wallet.findUnique({
            where : { walletNumber },
            select: {
                walletNumber: true,
                pointActivities: {
                    select: {
                        points: true,
                        type: true,
                    },
                },
            },
        });
    }
}