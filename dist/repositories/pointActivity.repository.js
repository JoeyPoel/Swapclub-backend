"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PointActivityRepository = void 0;
class PointActivityRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getActivitiesByWalletId(walletNumber) {
        return await this.prisma.pointActivity.findMany({
            where: { walletNumber },
            orderBy: { timestamp: "desc" }
        });
    }
}
exports.PointActivityRepository = PointActivityRepository;
