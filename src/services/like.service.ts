import { Like } from "@prisma/client";
import { LikeRepositoryInterface } from "../repositories/interfaces/like.repository.interface";

/**
 * Service for handling Like-related business logic.
 * @author Batuhan Arslan
 */
export class LikeService {
    private likeRepository: LikeRepositoryInterface;

    constructor(likeRepository: LikeRepositoryInterface) {
        this.likeRepository = likeRepository;
    }

    /**
     * Toggles the like status of a product for a user.
     * If the like exists, it removes it. If it doesn't exist, it creates it.
     * @param userId The ID of the user.
     * @param productLicensePlate The license plate of the product.
     * @returns An object indicating the new like status and the Like record if created.
     */
    public async toggleLike(userId: string, productLicensePlate: string): Promise<{ liked: boolean; like?: Like }> {
        const existingLike = await this.likeRepository.getLike(userId, productLicensePlate);

        if (existingLike) {
            await this.likeRepository.removeLike(userId, productLicensePlate);
            return { liked: false };
        } else {
            const newLike = await this.likeRepository.addLike(userId, productLicensePlate);
            return { liked: true, like: newLike };
        }
    }

    /**
     * Retrieves all likes for a specific user.
     * @param userId The ID of the user.
     * @returns A list of Like records.
     */
    public async getLikesByUser(userId: string): Promise<Like[]> {
        return await this.likeRepository.getLikesByUser(userId);
    }
}