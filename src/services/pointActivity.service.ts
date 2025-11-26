import { PointActivity } from "@prisma/client";
import { PointActivityRepositoryInterface } from "../repositories/interfaces/pointActivity.repository.interface"
import { PointActivityServiceInterface } from "./interfaces/pointActivity.service.interface"
import { BadRequestError } from "../errors/AppError";

export class PointActivityService implements PointActivityServiceInterface {
    public constructor(
        private pointActivityRepository: PointActivityRepositoryInterface
    ) {}

    public async getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]> {
        if (!walletNumber) {
            throw new BadRequestError("Wallet number is required");
        }

        return await this.pointActivityRepository.getActivitiesByWalletId(walletNumber);
    }
}