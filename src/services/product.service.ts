import { Product, Condition, Category, Gender, Size, Grade } from "@prisma/client";
import { ProductRepositoryInterface } from "../repositories/interfaces/product.repository.interface";
import { BadRequestError } from "../errors/AppError";

export class ProductService {
    private productRepository: ProductRepositoryInterface;

    constructor(productRepository: ProductRepositoryInterface) {
        this.productRepository = productRepository;
    }
    public async postProduct(data: Product): Promise<Product> {
        return await this.productRepository.create(data);
    }

    public async getAllProducts(category?: Category, gender?: Gender, size?: Size, condition?: Condition): Promise<Product[]> {
        if (category && !Object.values(Category).includes(category)) {
            throw new BadRequestError("Invalid category");
        }
        if (gender && !Object.values(Gender).includes(gender)) {
            throw new BadRequestError("Invalid gender");
        }
        if (size && !Object.values(Size).includes(size)) {
            throw new BadRequestError("Invalid size");
        }
        if (condition && !Object.values(Condition).includes(condition)) {
            throw new BadRequestError("Invalid condition");
        }

        return await this.productRepository.getAllProducts(category, gender, size, condition);
    }

    public async getProductById(id: string): Promise<(Product & { grade: Grade | null }) | null> {
        return await this.productRepository.getProductById(id);
    }

    public async publishProduct(productData: Partial<Product>): Promise<boolean> {
        return await this.productRepository.publishProduct(productData);
    }
}
