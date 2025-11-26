import { PointActivity } from "@prisma/client";
import prisma from "../config/prisma";
import { PointActivityRepositoryInterface } from "./interfaces/pointActivity.repository.interface";

export class PointActivityRepository implements PointActivityRepositoryInterface{

    public async getActivitiesByWalletId(walletNumber: string): Promise<PointActivity[]> {
        return await prisma.pointActivity.findMany({
            where: { walletNumber },
            orderBy: { timestamp: "desc"}
        });
    }
}