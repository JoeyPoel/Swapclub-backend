import { Condition, Product, Category, Gender, Size } from "@prisma/client";

export interface ProductRepositoryInterface {
    getAllProducts(category?: Category, gender?: Gender, size?: Size, condition?: Condition): Promise<Product[]>;
    getProductById(id: string): Promise<Product | null>;
    create(data: Product): Promise<Product>;
}
