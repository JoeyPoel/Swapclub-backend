import { PrismaClient, PointActivity } from "@prisma/client"
import { PointActivityRepositoryInterface } from "./interfaces/pointActivity.repository.interface";

export class PointActivityRepository implements PointActivityRepositoryInterface{
    public constructor(private prisma: PrismaClient) {}

    public async getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]> {
        return await this.prisma.pointActivity.findMany({
            where: { walletNumber },
            orderBy: { timestamp: "desc"}
        });
    }
}