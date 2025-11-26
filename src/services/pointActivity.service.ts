import { PointActivity } from "@prisma/client";
import { PointActivityServiceInterface } from "./interfaces/pointActivity.service.interface";

export class PointActivityService implements PointActivityServiceInterface {
    public constructor(private pointActivityRepository: PointActivityServiceInterface) {}

    public async getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]> {
        if (!walletNumber) {
            throw new Error("Wallet number is required");
        }

        return await this.pointActivityRepository.getActivitiesByWalletId(walletNumber);
    }
}