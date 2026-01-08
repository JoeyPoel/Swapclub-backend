import { Condition, Product, Category, Gender, Size, Grade, Brand, SubCategory, Color, Status} from "@prisma/client";

export interface ProductRepositoryInterface {
    getAllProducts(category?: Category,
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
        sortOrder?: 'asc' | 'desc'): Promise<(Product & { brand: Brand | null })[]>;
    getProductById(id: string): Promise<(Product & { grade: Grade | null; brand: Brand | null }) | null>;
    create(data: Product): Promise<Product>;
    getAllProducts(): Promise<Product[]>;
    getProductCount(): Promise<number>;
    getProductById(id: string): Promise<Product | null>;
    publishProduct(productData: Partial<Product>): Promise<boolean>;
    getProductsByWalletNumber(walletNumber: string, status?: Status): Promise<Product[]>;
    getProductCountByWalletNumber(walletNumber: string, status?: Status): Promise<number>;
}