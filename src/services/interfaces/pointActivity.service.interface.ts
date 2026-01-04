import { PointActivity, PointActivityType } from "@prisma/client";

export interface PointActivityServiceInterface {
    getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]>;
    getTotalPointActivity(type: PointActivityType[]): Promise<number>;
    getPointActivityByWallet(walletNumber: string, type: PointActivityType[]): Promise<number>;
}