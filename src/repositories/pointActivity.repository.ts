import { PrismaClient, PointActivity } from "@prisma/client"

export class PointActivityRepository {
    public constructor(private prisma: PrismaClient) {}

    public async getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]> {
        return await this.prisma.pointActivity.findMany({
            where: { walletNumber },
            orderBy: { timestamp: "desc"}
        });
    }
}