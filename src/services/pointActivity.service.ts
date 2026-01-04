import { PointActivity, PointActivityType } from "@prisma/client";
import { PointActivityRepositoryInterface } from "../repositories/interfaces/pointActivity.repository.interface"
import { PointActivityServiceInterface } from "./interfaces/pointActivity.service.interface"
import { BadRequestError } from "../errors/AppError";

export class PointActivityService implements PointActivityServiceInterface {
    public constructor(
        private pointActivityRepository: PointActivityRepositoryInterface
    ) {}

    /**
     * Retrieves all point activities from the repository.
     * @param walletNumber is a unique id.
     * @throws BadRequestError if no walletNumber is found.
     * @returns a Promise with an array of point activities.
     * @author Rowen Zaal.
     */
    public async getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]> {
        if (!walletNumber) {
            throw new BadRequestError("Wallet number is required");
        }

        return await this.pointActivityRepository.getActivitiesByWalletId(walletNumber);
    }
    public async getTotalPointActivity(type: PointActivityType[]): Promise<number> {
            return  await this.pointActivityRepository.getTotalPointActivity(type);
        } 
    public async getPointActivityByWallet(walletNumber: string, type: PointActivityType[]): Promise<number> { 
        return await this.pointActivityRepository.getPointActivityByWallet(walletNumber, type);
    }

}