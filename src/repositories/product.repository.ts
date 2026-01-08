import prisma from "../config/prisma";
import { ProductRepositoryInterface } from "./interfaces/product.repository.interface";
import { InternalServerError } from "../errors/AppError";
import { Category, Condition, Gender, Product, Size, Grade, Brand, SubCategory, Color, Status } from "@prisma/client";
import e from "express";

export class ProductRepository implements ProductRepositoryInterface {
    /**
     * Retrieves all products from the prisma database.
     * @throws InternalServerError if the retrieval fails.
     * @returns a Promise with an array of products.
     */
    public async getAllProducts(category?: Category,
        gender?: Gender,
        size?: Size,
        condition?: Condition,
        brand?: Brand[],
        subcategory?: SubCategory[],
        color?: Color[],
        pointsMin?: number,
        pointsMax?: number,
        keyword?: string,
        sortBy?: string,
        sortOrder?: 'asc' | 'desc'): Promise<(Product & { brand: Brand | null })[]> {
        try {
            const where: any = {
                category: category || undefined,
                size: size || undefined,
            };

            if (condition) {
                where.grade = {
                    condition: condition
                };
            }

            if (color) {
                const colors = (Array.isArray(color) ? color : [color]).filter((c: any) => c && c !== "");
                if (colors.length > 0) {
                    where.colors = { some: { name: { in: colors as any } } };
                }
            }
            if (brand) {
                const brands = (Array.isArray(brand) ? brand : [brand]).filter((b: any) => b && b !== "");
                if (brands.length > 0) {
                    where.brand = { name: { in: brands as any } };
                }
            }
            if (subcategory) {
                const subcategories = (Array.isArray(subcategory) ? subcategory : [subcategory]).filter((s: any) => s && s !== "");
                if (subcategories.length > 0) {
                    where.subCategory = { name: { in: subcategories as any } };
                }
            }

            if (pointsMin !== undefined || pointsMax !== undefined) {
                where.price = {};
                if (pointsMin !== undefined) where.price.gte = pointsMin;
                if (pointsMax !== undefined) where.price.lte = pointsMax;
            }

            if (gender === Gender.FEMALE || gender === Gender.MALE) {
                where.gender = { in: [gender, Gender.UNISEX] };
            } else if (gender) {
                where.gender = gender;
            }

            if (keyword) {
                where.OR = [
                    { name: { contains: keyword, mode: 'insensitive' } },
                    { brand: { name: { contains: keyword, mode: 'insensitive' } } }
                ];
            }

            let orderBy: any = undefined;
            if (sortBy) {
                if (sortBy === 'price') {
                    orderBy = { price: sortOrder || 'asc' };
                } else if (sortBy === 'date' || sortBy === 'newest') {
                    orderBy = { createdAt: sortOrder || 'desc' };
                }
            }

            return await prisma.product.findMany({
                where,
                include: { grade: true, brand: true },
                orderBy
            });
        } catch (error) {
            console.error("Error fetching products:", error);
            throw new InternalServerError("Failed to retrieve products.");
        }
    }
    public async getProductCount(): Promise<number> {
        try {
            return await prisma.product.count();
        } catch (error) {
            throw new InternalServerError("Failed to retrieve product count.");
        }
    }

    /**
     * Retrieves a product by id from the prisma database.
     * @param id is the licensePlate of the product.
     * @throws InternalServerError if the retrieval fails.
     * @returns a Promise with the product or null.
     */
    public async getProductById(id: string): Promise<(Product & { grade: Grade | null; brand: Brand | null }) | null> {
        try {
            return await prisma.product.findUnique({
                where: { licensePlate: id },
                include: { grade: true, brand: true }
            });
        } catch (error) {
            throw new InternalServerError("Failed to retrieve product.");
        }
    }
    public async create(data: Product) {
        return await prisma.product.create({
            data: {
                ...data,
            }
        })
    }
    public async getProductsByWalletNumber(walletNumber: string, status?: Status): Promise<Product[]> {
        try {
            if (!status) {
                return await prisma.product.findMany({
                    where: { walletNumber }
                });
            } else {

                return await prisma.product.findMany({
                    where: { walletNumber, status }
                });
            }
        } catch (error) {
            throw new InternalServerError("Failed to retrieve products by wallet number.");
        }
    }
    public async getProductCountByWalletNumber(walletNumber: string, status?: Status): Promise<number> {
        try {
            if (!status) {
                return await prisma.product.count({
                    where: { walletNumber }
                });
            } else {
                return await prisma.product.count({  
                    where: { walletNumber, status }
                });
            }
        } catch (error) {
            throw new InternalServerError("Failed to retrieve product count by wallet number.");
        }
    }


    /**
     * sets the product state to LISTEDFORSALE
     * @param productData is the product to be published.
     * @returns a promise with a boolean indicating success.
     */
    public async publishProduct(productData: Partial<Product>): Promise<boolean> {
        try {
            await prisma.product.update({
                data: {
                    status: Status.IN_STOCK,
                } ,
                where: { licensePlate: productData.licensePlate}
            })
            return true;
        }
        catch (error) {
            console.error("Error publishing product:", error);
            throw new InternalServerError("Failed to publish product.");
        }
    }
}
