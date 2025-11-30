import { Request, Response, NextFunction } from "express";
import { PointActivity } from "@prisma/client"
import { PointActivityServiceInterface } from "../services/interfaces/pointActivity.service.interface";

export class PointActivityController {
    constructor(
        private pointActivityService: PointActivityServiceInterface
    ) {}

    /**
     * Controls a request for retrieving all point activities by walletNumber.
     * @param req the request object.
     * @param res the response object.
     * @param next passes control to the next middleware.
     * @author Rowen Zaal.
     */
    public async getPointActivity(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const walletNumber: string = req.query.walletNumber as string;

            const activities: PointActivity[] = await this.pointActivityService.getActivitiesByWalletId(walletNumber);
            res.status(200).json(activities);
        } catch(err) {
            next(err);
        }
    }
}