"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PointActivityController = void 0;
class PointActivityController {
    constructor(pointActivityService) {
        this.pointActivityService = pointActivityService;
    }
    async getPointActivity(req, res, next) {
        try {
            const { wallet } = req.body;
            const activities = await this.pointActivityService.getActivitiesByWalletId(wallet);
            res.status(200).json(activities);
        }
        catch (err) {
            if (err instanceof Error) {
                res.status(404).json({ message: err.message });
            }
            next(err);
        }
    }
}
exports.PointActivityController = PointActivityController;
