import { Product, Condition, Category, Gender, Size, Grade, Brand, SubCategory, Color } from "@prisma/client";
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

    public async getAllProducts(category?: Category,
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
        sortOrder?: 'asc' | 'desc'): Promise<(Product & { brand: Brand | null })[]> {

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

        if (sortBy && !['price', 'date', 'newest'].includes(sortBy)) {
            throw new BadRequestError("Invalid sort option");
        }

        if (sortOrder && !['asc', 'desc'].includes(sortOrder)) {
            throw new BadRequestError("Invalid sort order");
        }


        return await this.productRepository.getAllProducts(category, gender, size, condition, brand, subcategory, color, pointsMin, pointsMax, keyword, sortBy, sortOrder);
    }

    public async getProductById(id: string): Promise<(Product & { grade: Grade | null; brand: Brand | null }) | null> {
        return await this.productRepository.getProductById(id);
    }

    public async publishProduct(productData: Partial<Product>): Promise<boolean> {
        return await this.productRepository.publishProduct(productData);
    }
}
