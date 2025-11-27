import { PointActivity } from "@prisma/client";

export interface PointActivityRepositoryInterface {
    getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]>
}