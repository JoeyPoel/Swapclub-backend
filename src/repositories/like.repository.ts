import { Like } from "@prisma/client";
import prisma from "../config/prisma";
import { LikeRepositoryInterface } from "./interfaces/like.repository.interface";

/**
 * Repository for handling Like-related database operations.
 * @author Batuhan Arslan
 */
export class LikeRepository implements LikeRepositoryInterface {

    /**
     * Adds a like for a product by a user.
     * @param userId The ID of the user.
     * @param productLicensePlate The license plate of the product.
     * @returns The created Like record.
     */
    public async addLike(userId: string, productLicensePlate: string): Promise<Like> {
        return await prisma.like.create({
            data: {
                userId,
                productLicensePlate,
            },
        });
    }

    /**
     * Removes a like for a product by a user.
     * @param userId The ID of the user.
     * @param productLicensePlate The license plate of the product.
     * @returns The deleted Like record.
     */
    public async removeLike(userId: string, productLicensePlate: string): Promise<Like> {
        return await prisma.like.delete({
            where: {
                userId_productLicensePlate: {
                    userId,
                    productLicensePlate,
                },
            },
        });
    }

    /**
     * Retrieves all likes made by a specific user.
     * @param userId The ID of the user.
     * @returns A list of Like records including the associated products.
     */
    public async getLikesByUser(userId: string): Promise<Like[]> {
        return await prisma.like.findMany({
            where: {
                userId,
            },
            include: {
                product: {
                    include: {
                        grade: true
                    }
                },
            },
        });
    }

    /**
     * Retrieves a specific like record.
     * @param userId The ID of the user.
     * @param productLicensePlate The license plate of the product.
     * @returns The Like record if found, otherwise null.
     */
    public async getLike(userId: string, productLicensePlate: string): Promise<Like | null> {
        return await prisma.like.findUnique({
            where: {
                userId_productLicensePlate: {
                    userId,
                    productLicensePlate,
                },
            },
        });
    }
}

