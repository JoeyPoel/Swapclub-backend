import { PrismaClient, Brand, Category } from "@prisma/client";
import { IBrandRepository } from "./interfaces/brand.repository.interface";


export class BrandRepository implements IBrandRepository {
    private prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
    }

    public async findAll(category?: Category): Promise<Brand[]> {
        return await this.prisma.brand.findMany({
            where: category ? {
                products: {
                    some: {
                        category: category
                    }
                }
            } : undefined
        });
    }
}
