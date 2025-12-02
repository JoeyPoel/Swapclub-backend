import { Like } from "@prisma/client";

export interface LikeRepositoryInterface {
    addLike(userId: string, productLicensePlate: string): Promise<Like>;
    removeLike(userId: string, productLicensePlate: string): Promise<Like>;
    getLikesByUser(userId: string): Promise<Like[]>;
    getLike(userId: string, productLicensePlate: string): Promise<Like | null>;
}
