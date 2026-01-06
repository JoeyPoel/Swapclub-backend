import {WalletRepository} from "../repositories/wallet.repository";
import {AppError, BadRequestError, NotFoundError} from "../errors/AppError";
import { WalletStatsReadModel } from "../dto/wallet/wallet.stats.read.model";
import { WalletStats } from "../dto/wallet/wallet.stats";
import { PointActivityType } from "@prisma/client";

export class WalletService {
    constructor(
        private walletRepository: WalletRepository
    ) {}

    public async getWalletPointsById(id: string) {
        const wallet = await this.walletRepository.getWalletById(id);

        if (!wallet) {
            throw new AppError("Wallet not found", 404);
        }

        return wallet.points;
    }

    /**
     * Retrieves a WalletStatsReadModel from the repository, which gets mapped to a WalletStats DTO.
     * @param walletNumber is the unique wallet id.
     * @throws BadRequestError if no walletNumber is found.
     * @throws NotFoundError if no wallet is found with the given walletNumber.
     * @returns a Promise of a WalletStats DTO.
     * @author Rowen Zaal.
     */
    public async getWalletStatsById(walletNumber: string): Promise<WalletStats> {
        if (!walletNumber) {
            throw new BadRequestError("Wallet number is required");
        }

        const walletStatsReadModel: WalletStatsReadModel | null =  await this.walletRepository.findWalletWithActivitiesForStats(walletNumber);

        if (!walletStatsReadModel) {
            throw new NotFoundError("Wallet not found.")
        }

        return this.mapToWalletStats(walletStatsReadModel);
    }

    /**
     * Calculates wallet stats and maps a WalletStatsReadModel to a WalletStats DTO.
     * @param walletStatsReadModel is a WalletStatsReadModel containing walletNumber and point activities.
     * @author Rowen Zaal.
     */
    private mapToWalletStats(walletStatsReadModel: WalletStatsReadModel): WalletStats {
        const activities = walletStatsReadModel.pointActivities;

        const totalEarned = activities
            .filter(a => a.points > 0)
            .reduce((sum, a) => sum + a.points, 0);

        const totalSpent = activities
            .filter(a => a.points < 0)
            .reduce((sum, a) => sum + Math.abs(a.points), 0);

        const itemsGiven = activities
            .filter(a => a.type === PointActivityType.CONTRIBUTION)
            .length;

        const itemsTaken = activities
            .filter(a => a.type === PointActivityType.CLAIM)
            .length;

        return {
            walletNumber: walletStatsReadModel.walletNumber,
            totalEarned,
            totalSpent,
            itemsGiven,
            itemsTaken,
        };
    }
}