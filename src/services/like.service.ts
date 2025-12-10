import { LikedProduct } from "@prisma/client";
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
     * Toggles the like status of a product for a customer.
     * If the like exists, it removes it. If it doesn't exist, it creates it.
     * @param customerId The ID of the customer.
     * @param productLicensePlate The license plate of the product.
     * @returns An object indicating the new like status and the Like record if created.
     */
    public async toggleLike(customerId: string, productLicensePlate: string): Promise<{ liked: boolean; like?: LikedProduct }> {
        const existingLike = await this.likeRepository.getLike(customerId, productLicensePlate);

        if (existingLike) {
            await this.likeRepository.removeLike(customerId, productLicensePlate);
            return { liked: false };
        } else {
            const newLike = await this.likeRepository.addLike(customerId, productLicensePlate);
            return { liked: true, like: newLike };
        }
    }

    /**
     * Retrieves all likes for a specific customer.
     * @param customerId The ID of the customer.
     * @returns A list of Like records.
     */
    public async getLikesByCustomer(customerId: string): Promise<LikedProduct[]> {
        return await this.likeRepository.getLikesByCustomer(customerId);
    }
}