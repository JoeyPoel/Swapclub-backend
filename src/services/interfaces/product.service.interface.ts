import { Product } from "@prisma/client";

export interface ProductServiceInterface {
    getAllProducts(): Promise<Product[]>;
    getProductById(id: string): Promise<Product | null>;
    postProduct(data: Product): Promise<Product>;
    getProductCount(): Promise<number>;
    getProductsByWalletNumber(walletNumber: string, status?: string): Promise<Product[]>;
    getProductCountByWalletNumber(walletNumber: string, status?: string): Promise<number>; 
}

