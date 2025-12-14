import { LikedProduct } from "@prisma/client";

export interface LikeRepositoryInterface {
    addLike(customerId: string, productLicensePlate: string): Promise<LikedProduct>;
    removeLike(customerId: string, productLicensePlate: string): Promise<LikedProduct>;
    getLikesByCustomer(customerId: string): Promise<LikedProduct[]>;
    getLike(customerId: string, productLicensePlate: string): Promise<LikedProduct | null>;
}
