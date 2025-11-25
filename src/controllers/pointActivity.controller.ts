import { Request, Response, NextFunction } from "express";
import {PointActivityService} from "../services/pointActivity.service";
import { PointActivity } from "@prisma/client"

export class PointActivityController {
    constructor(private pointActivityService: PointActivityService) {}

    public async getPointActivity(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const { wallet } = req.body;

            const activities: PointActivity[] = await this.pointActivityService.getActivitiesByWalletId(wallet);

            res.status(200).json(activities);
        } catch(err) {
            if (err instanceof Error) {
                res.status(404).json({ message: err.message });
            }
            next(err);
        }
    }
}