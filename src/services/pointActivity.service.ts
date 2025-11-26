import {PointActivityRepository} from "../repositories/pointActivity.repository";

export class PointActivityService {
    public constructor(private pointActivityRepository: PointActivityRepository) {}

    public async getActivitiesByWalletId(walletNumber: string) {
        if (!walletNumber) {
            throw new Error("Wallet number is required");
        }

        return await this.pointActivityRepository.getActivitiesByWalletId(walletNumber);
    }
}