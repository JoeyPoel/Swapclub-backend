import { PointActivity, PointActivityType } from "@prisma/client";
import prisma from "../config/prisma";
import { PointActivityRepositoryInterface } from "./interfaces/pointActivity.repository.interface";
import { InternalServerError } from "../errors/AppError";

export class PointActivityRepository implements PointActivityRepositoryInterface {
    /**
     * Retrieves point activities by walletNumber from the prisma database.
     * @param walletNumber is a unique id.
     * @throws InternalServerError if the retrieval fails.
     * @returns a Promise with an array of point activities.
     * @author Rowen Zaal.
     */
    public async getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]> {
        try {
            return await prisma.pointActivity.findMany({
                where: { walletNumber },
                orderBy: { timestamp: "desc"}
            });
        } catch (error) {
            throw new InternalServerError("Failed to retrieve point activities.")
        }
    }

    public async getTotalPointActivity(type: PointActivityType): Promise<number> {
        try {
            const result = await prisma.pointActivity.aggregate({
                where: {type: type === PointActivityType.CONTRIBUTION ? {in: [PointActivityType.CONTRIBUTION, PointActivityType.BONUS]} : type },
                _sum: { points: true }
            });
            return result._sum.points || 0;
        } catch (error) {
            throw new InternalServerError("Failed to retrieve total point activity.")
        }
    }


    public async getPointActivityByWallet(walletNumber: string, type: PointActivityType): Promise<number> {
        try {
            const result = await prisma.pointActivity.aggregate({
                where: {walletNumber: walletNumber,  type: type === PointActivityType.CONTRIBUTION ? {in: [PointActivityType.CONTRIBUTION, PointActivityType.BONUS]} : type },
                _sum: { points: true }
            });
            return result._sum.points || 0;
        } catch (error) {
            throw new InternalServerError("Failed to retrieve point activity by wallet.")
        }
    }


}