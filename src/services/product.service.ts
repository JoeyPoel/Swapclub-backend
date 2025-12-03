import { Product, Category, Condition, Gender, Size } from "@prisma/client";
import { ProductRepositoryInterface } from "../repositories/interfaces/product.repository.interface";

export class ProductService {
    private productRepository: ProductRepositoryInterface;

    constructor(productRepository: ProductRepositoryInterface) {
        this.productRepository = productRepository;
    }

    public async getAllProducts(category?: Category, gender?: Gender, size?: Size, condition?: Condition): Promise<Product[]> {
        return await this.productRepository.getAllProducts(category || undefined, gender || undefined, size || undefined, condition || undefined);
    }

    public async getProductById(id: string): Promise<Product | null> {
        return await this.productRepository.getProductById(id);
    }
}
