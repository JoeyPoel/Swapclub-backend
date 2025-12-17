import { PointActivity } from "@prisma/client";

export interface PointActivityRepositoryInterface {
    getPointActivityByWallet(walletNumber: string, type: string): number | PromiseLike<number>;
    getTotalPointActivity(type: string): number | PromiseLike<number>;
    getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]>
}