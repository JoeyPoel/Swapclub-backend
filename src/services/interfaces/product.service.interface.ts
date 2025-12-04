import { Product } from "@prisma/client";

export interface ProductServiceInterface {
    getAllProducts(): Promise<Product[]>;
    getProductById(id: string): Promise<Product | null>;
}

