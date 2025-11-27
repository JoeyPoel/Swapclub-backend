import { PointActivity } from "@prisma/client";

export interface PointActivityServiceInterface {
    getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]>;
}