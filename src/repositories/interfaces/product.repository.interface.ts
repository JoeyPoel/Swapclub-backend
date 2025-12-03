import { Condition, Product, Gender, Size, Category } from "@prisma/client";

export interface ProductRepositoryInterface {
    getAllProducts(category?: Category, gender?: Gender, size?: Size, condition?: Condition): Promise<Product[]>;
    getProductById(id: string): Promise<Product | null>;
}
