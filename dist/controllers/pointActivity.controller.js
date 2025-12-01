"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PointActivityController = void 0;
class PointActivityController {
    constructor(pointActivityService) {
        this.pointActivityService = pointActivityService;
    }
    /**
     * Controls a request for retrieving all point activities by walletNumber.
     * @param req the request object.
     * @param res the response object.
     * @param next passes control to the next middleware.
     * @author Rowen Zaal.
     */
    async getPointActivity(req, res, next) {
        try {
            const walletNumber = req.query.walletNumber;
            const activities = await this.pointActivityService.getActivitiesByWalletId(walletNumber);
            res.status(200).json(activities);
        }
        catch (err) {
            next(err);
        }
    }
}
exports.PointActivityController = PointActivityController;
