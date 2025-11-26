import { Request, Response, NextFunction } from "express";
import { PointActivity } from "@prisma/client"
import { PointActivityServiceInterface } from "../services/interfaces/pointActivity.service.interface";

export class PointActivityController {
    constructor(private pointActivityService: PointActivityServiceInterface) {}

    public async getPointActivity(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const wallet: string = req.body.wallet;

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