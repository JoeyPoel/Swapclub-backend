import { Product } from "@prisma/client";
import { ProductRepositoryInterface } from "../repositories/interfaces/product.repository.interface";

export class ProductService {
    private productRepository: ProductRepositoryInterface;

    constructor(productRepository: ProductRepositoryInterface) {
        this.productRepository = productRepository;
    }
    public async postProduct(data: Product): Promise<Product> {
        return await this.prisma.product.create({
            data:{
                ...data,
            }
        })
    }

    public async getAllProducts(): Promise<Product[]> {
        return await this.productRepository.getAllProducts();
    }

    public async getProductById(id: string): Promise<Product | null> {
        return await this.productRepository.getProductById(id);
    }
}
