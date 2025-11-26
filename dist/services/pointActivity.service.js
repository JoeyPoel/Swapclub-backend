"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PointActivityService = void 0;
class PointActivityService {
    constructor(pointActivityRepository) {
        this.pointActivityRepository = pointActivityRepository;
    }
    async getActivitiesByWalletId(walletNumber) {
        if (!walletNumber) {
            throw new Error("Wallet number is required");
        }
        return await this.pointActivityRepository.getActivitiesByWalletId(walletNumber);
    }
}
exports.PointActivityService = PointActivityService;
