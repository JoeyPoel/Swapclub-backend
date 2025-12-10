import prisma from "../config/prisma";
import { ProductRepositoryInterface } from "./interfaces/product.repository.interface";
import { InternalServerError } from "../errors/AppError";
import { Category, Condition, Gender, Product, Size, Grade, Brand, SubCategory, Color } from "@prisma/client";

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
        keyword?: string): Promise<Product[]> {
        try {
            console.log("Filtering products with:", { category, gender, size, condition, brand, subcategory, color, pointsMin, pointsMax, keyword });

            const where: any = {
                category: category || undefined,
                condition: condition || undefined,
                size: size || undefined,
            };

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

            return await prisma.product.findMany({
                where,
                include: { grade: true }
            });
        } catch (error) {
            console.error("Error fetching products:", error);
            throw new InternalServerError("Failed to retrieve products.");
        }
    }

    /**
     * Retrieves a product by id from the prisma database.
     * @param id is the licensePlate of the product.
     * @throws InternalServerError if the retrieval fails.
     * @returns a Promise with the product or null.
     */
    public async getProductById(id: string): Promise<(Product & { grade: Grade | null }) | null> {
        try {
            return await prisma.product.findUnique({
                where: { licensePlate: id },
                include: { grade: true }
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
}
