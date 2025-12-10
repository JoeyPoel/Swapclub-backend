import { Condition, Product, Category, Gender, Size, Grade } from "@prisma/client";

export interface ProductRepositoryInterface {
    getAllProducts(category?: Category, gender?: Gender, size?: Size, condition?: Condition, color?: string, pointsMin?: number, pointsMax?: number, keyword?: string): Promise<Product[]>;
    getProductById(id: string): Promise<(Product & { grade: Grade | null }) | null>;
    create(data: Product): Promise<Product>;
}
