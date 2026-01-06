import {Wallet} from "@prisma/client";
import { WalletStatsReadModel } from "../../dto/wallet/wallet.stats.read.model";

export interface WalletRepositoryInterface {
    getWalletById(id: string): Promise<Wallet | null>;
    findWalletWithActivitiesForStats(walletNumber: string): Promise<WalletStatsReadModel | null>;
}