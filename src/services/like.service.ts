import { Like } from "@prisma/client";
import { LikeRepositoryInterface } from "../repositories/interfaces/like.repository.interface";

export class LikeService {
    private likeRepository: LikeRepositoryInterface;

    constructor(likeRepository: LikeRepositoryInterface) {
        this.likeRepository = likeRepository;
    }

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

    public async getLikesByUser(userId: string): Promise<Like[]> {
        return await this.likeRepository.getLikesByUser(userId);
    }
}
