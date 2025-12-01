"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PointActivityService = void 0;
const AppError_1 = require("../errors/AppError");
class PointActivityService {
    constructor(pointActivityRepository) {
        this.pointActivityRepository = pointActivityRepository;
    }
    /**
     * Retrieves all point activities from the repository.
     * @param walletNumber is a unique id.
     * @throws BadRequestError if no walletNumber is found.
     * @returns a Promise with an array of point activities.
     * @author Rowen Zaal.
     */
    async getActivitiesByWalletId(walletNumber) {
        if (!walletNumber) {
            throw new AppError_1.BadRequestError("Wallet number is required");
        }
        return await this.pointActivityRepository.getActivitiesByWalletId(walletNumber);
    }
}
exports.PointActivityService = PointActivityService;
