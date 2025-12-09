import { Condition, Product, Category, Gender, Size, Grade } from "@prisma/client";

export interface ProductRepositoryInterface {
    getAllProducts(category?: Category, gender?: Gender, size?: Size, condition?: Condition): Promise<Product[]>;
    getProductById(id: string): Promise<(Product & { grade: Grade | null }) | null>;
    create(data: Product): Promise<Product>;
    getAllProducts(): Promise<Product[]>;
    getProductById(id: string): Promise<Product | null>;
    publishProduct(productData: Partial<Product>): Promise<boolean>;
}
