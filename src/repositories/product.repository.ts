import prisma from "../config/prisma";
import { ProductRepositoryInterface } from "./interfaces/product.repository.interface";
import { InternalServerError } from "../errors/AppError";
import { Category, Condition, Gender, Product, Size, Grade } from "@prisma/client";

export class ProductRepository implements ProductRepositoryInterface {
    /**
     * Retrieves all products from the prisma database.
     * @throws InternalServerError if the retrieval fails.
     * @returns a Promise with an array of products.
     */
    public async getAllProducts(category?: Category, gender?: Gender, size?: Size, condition?: Condition): Promise<Product[]> {
        try {
            const where: any = {
                category: category || undefined,
                condition: condition || undefined,
                size: size || undefined,
            };

            if (gender === Gender.FEMALE || gender === Gender.MALE) {
                where.gender = { in: [gender, Gender.UNISEX] };
            } else if (gender) {
                where.gender = gender;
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
