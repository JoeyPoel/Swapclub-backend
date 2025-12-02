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
     * Toggles the like status of a product for a user.
     * @param req Express request object
     * @param res Express response object
     * @param next Express next function
     */
    public toggleLike = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { id } = req.params; // productLicensePlate
            const userId = req.body.userId;

            if (!userId) {
                throw new BadRequestError("User ID is required");
            }

            const result = await this.likeService.toggleLike(userId, id);
            res.status(200).json(result);
        } catch (error) {
            next(error);
        }
    };

    /**
     * Retrieves all likes for a specific user.
     * @param req Express request object
     * @param res Express response object
     * @param next Express next function
     */
    public getLikesByUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { userId } = req.params;
            const likes = await this.likeService.getLikesByUser(userId);
            res.status(200).json(likes);
        } catch (error) {
            next(error);
        }
    };
}
