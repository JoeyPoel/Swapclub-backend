import { Request, Response, NextFunction } from "express";
import { PointActivity, PointActivityType } from "@prisma/client"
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
    public getPointActivity = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const walletNumber: string = req.query.walletNumber as string;

            const activities: PointActivity[] = await this.pointActivityService.getActivitiesByWalletId(walletNumber);
            res.status(200).json(activities);
        } catch(err) {
            next(err);
        }
    }
    public getTotalPointActivityHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
              const type = req.query.type as string;
            const pointActivityType = type === 'CONTRIBUTION' ? PointActivityType.CONTRIBUTION : type === 'BONUS' ? PointActivityType.BONUS : PointActivityType.CLAIM; 
            const totalPoints: number = await this.pointActivityService.getTotalPointActivity(pointActivityType);
            res.status(200).json({ totalPoints });
        } catch (err) {
            next(err);
        }
    }


    public getPointActivityByWalletHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const walletNumber: string = req.query.walletNumber as string;
            const type = req.query.type as string;
            const pointActivityType = type === 'CONTRIBUTION' ? PointActivityType.CONTRIBUTION : type === 'BONUS' ? PointActivityType.BONUS : PointActivityType.CLAIM; 
            const pointsSpent: number = await this.pointActivityService.getPointActivityByWallet(walletNumber, pointActivityType);
            res.status(200).json({ pointsSpent });
        } catch (err) {
            next(err);
        }
    }
}