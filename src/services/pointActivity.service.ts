import { PointActivity } from "@prisma/client";
import { PointActivityRepositoryInterface } from "../repositories/interfaces/pointActivity.repository.interface"
import { PointActivityServiceInterface } from "./interfaces/pointActivity.service.interface"

export class PointActivityService implements PointActivityServiceInterface {
    public constructor(
        private pointActivityRepository: PointActivityRepositoryInterface
    ) {}

    public async getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]> {
        if (!walletNumber) {
            throw new Error("Wallet number is required");
        }

        return await this.pointActivityRepository.getActivitiesByWalletId(walletNumber);
    }
}