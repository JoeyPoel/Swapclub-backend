import {Wallet} from "@prisma/client";


export interface WalletRepositoryInterface {
    getWalletById(id: string): Promise<Wallet | null>;
}