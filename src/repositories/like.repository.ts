import { LikedProduct } from "@prisma/client";
import prisma from "../config/prisma";
import { LikeRepositoryInterface } from "./interfaces/like.repository.interface";

/**
 * Repository for handling Like-related database operations.
 * @author Batuhan Arslan
 */
export class LikeRepository implements LikeRepositoryInterface {

    private prisma: typeof prisma;

    /**
     * @param prismaClient Optional PrismaClient instance for dependency injection (DIP).
     * Defaults to the global prisma instance if not provided.
     */
    constructor(prismaClient: typeof prisma = prisma) {
        this.prisma = prismaClient;
    }

    /**
     * Adds a like for a product by a customer.
     * @param customerId The ID of the customer.
     * @param productLicensePlate The license plate of the product.
     * @returns The created Like record.
     */
    public async addLike(customerId: string, productLicensePlate: string): Promise<LikedProduct> {
        return await this.prisma.likedProduct.create({
            data: {
                customerId,
                productLicensePlate,
            },
        });
    }

    /**
     * Removes a like for a product by a customer.
     * @param customerId The ID of the customer.
     * @param productLicensePlate The license plate of the product.
     * @returns The deleted Like record.
     */
    public async removeLike(customerId: string, productLicensePlate: string): Promise<LikedProduct> {
        return await this.prisma.likedProduct.delete({
            where: {
                customerId_productLicensePlate: {
                    customerId,
                    productLicensePlate,
                },
            },
        });
    }

    /**
     * Retrieves all likes made by a specific customer.
     * @param customerId The ID of the customer.
     * @returns A list of Like records including the associated products.
     */
    public async getLikesByCustomer(customerId: string): Promise<LikedProduct[]> {
        return await this.prisma.likedProduct.findMany({
            where: {
                customerId,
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
     * @param customerId The ID of the customer.
     * @param productLicensePlate The license plate of the product.
     * @returns The Like record if found, otherwise null.
     */
    public async getLike(customerId: string, productLicensePlate: string): Promise<LikedProduct | null> {
        return await this.prisma.likedProduct.findUnique({
            where: {
                customerId_productLicensePlate: {
                    customerId,
                    productLicensePlate,
                },
            },
        });
    }
}

