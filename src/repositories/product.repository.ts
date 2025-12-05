import { Product } from "@prisma/client";
import prisma from "../config/prisma";
import { ProductRepositoryInterface } from "./interfaces/product.repository.interface";
import { InternalServerError } from "../errors/AppError";

export class ProductRepository implements ProductRepositoryInterface {
    /**
     * Retrieves all products from the prisma database.
     * @throws InternalServerError if the retrieval fails.
     * @returns a Promise with an array of products.
     */
    public async getAllProducts(): Promise<Product[]> {
        try {
            return await prisma.product.findMany();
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
    public async getProductById(id: string): Promise<Product | null> {
        try {
            return await prisma.product.findUnique({
                where: { licensePlate: id }
            });
        } catch (error) {
            throw new InternalServerError("Failed to retrieve product.");
        }
    }
    public async create(data: Product){
        return await prisma.product.create({
            data:{
                ...data,
            }
        })
    }
}
