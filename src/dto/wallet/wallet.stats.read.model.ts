import { PointActivityType } from "@prisma/client";

export interface WalletStatsReadModel {
    walletNumber: string;
    pointActivities: {
        points: number;
        type: PointActivityType;
    }[];
}