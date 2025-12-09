import { Like } from "@prisma/client";

export interface LikeRepositoryInterface {
    addLike(customerId: string, productLicensePlate: string): Promise<Like>;
    removeLike(customerId: string, productLicensePlate: string): Promise<Like>;
    getLikesByCustomer(customerId: string): Promise<Like[]>;
    getLike(customerId: string, productLicensePlate: string): Promise<Like | null>;
}
