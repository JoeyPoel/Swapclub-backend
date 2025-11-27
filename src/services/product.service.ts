import { PrismaClient, Product } from "@prisma/client";

export class ProductService {
    private prisma: PrismaClient;

    constructor(prisma: PrismaClient) {
        this.prisma = prisma;
    }
    public async postProduct(data: Product): Promise<Product> {
        return await this.prisma.product.create({
            data:{
                ...data,
            }
        })
    }

    public async getAllProducts(): Promise<Product[]> {
        return await this.prisma.product.findMany();
    }

    public async getProductById(id: string): Promise<Product | null> {
        return await this.prisma.product.findUnique({
            where: { licensePlate: id }
        });
    }
}
