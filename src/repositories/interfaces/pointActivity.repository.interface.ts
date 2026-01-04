import { PointActivity, PointActivityType } from "@prisma/client";

export interface PointActivityRepositoryInterface {
    getPointActivityByWallet(walletNumber: string, type: PointActivityType[]): number | PromiseLike<number>;
    getTotalPointActivity(type: PointActivityType[]): number | PromiseLike<number>;
    getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]>
}