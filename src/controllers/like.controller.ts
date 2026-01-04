import { Request, Response, NextFunction } from "express";
import { LikeService } from "../services/like.service";
import { BadRequestError } from "../errors/AppError";

/**
 * Controller for handling like-related requests.
 * @author Batuhan Arslan
 */
export class LikeController {
    private likeService: LikeService;

    constructor(likeService: LikeService) {
        this.likeService = likeService;
    }

    /**
     * Toggles the like status of a product for a customer.
     * @param req Express request object
     * @param res Express response object
     * @param next Express next function
     */
    public toggleLike = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = req.params; // productLicensePlate
            const customerId = (req as any).user?.sub;

            if (!customerId) {
                throw new BadRequestError("User not authorized");
            }

            const result = await this.likeService.toggleLike(customerId, id);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    };

    /**
     * Retrieves all likes for a specific customer.
     * @param req Express request object
     * @param res Express response object
     * @param next Express next function
     */
    public getLikesByCustomer = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { customerId } = req.params;
            const likes = await this.likeService.getLikesByCustomer(customerId);
            res.status(200).json(likes);
        } catch (error) {
            next(error);
        }
    };
}
