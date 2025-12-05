import { Product } from "@prisma/client";

export interface ProductRepositoryInterface {
    getAllProducts(): Promise<Product[]>;
    getProductById(id: string): Promise<Product | null>;
    create(data: Product): Promise<Product>;
}
