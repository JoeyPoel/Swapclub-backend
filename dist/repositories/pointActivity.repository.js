"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PointActivityRepository = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const AppError_1 = require("../errors/AppError");
class PointActivityRepository {
    /**
     * Retrieves point activities by walletNumber from the prisma database.
     * @param walletNumber is a unique id.
     * @throws InternalServerError if the retrieval fails.
     * @returns a Promise with an array of point activities.
     * @author Rowen Zaal.
     */
    async getActivitiesByWalletId(walletNumber) {
        try {
            return await prisma_1.default.pointActivity.findMany({
                where: { walletNumber },
                orderBy: { timestamp: "desc" }
            });
        }
        catch (error) {
            throw new AppError_1.InternalServerError("Failed to retrieve point activities.");
        }
    }
}
exports.PointActivityRepository = PointActivityRepository;
