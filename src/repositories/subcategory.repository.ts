import { PrismaClient, SubCategory, Category } from "@prisma/client";
import { ISubCategoryRepository } from "./interfaces/subcategory.repository.interface";


export class SubCategoryRepository implements ISubCategoryRepository {
    private prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
    }

    public async findAll(category?: Category): Promise<SubCategory[]> {
        return await this.prisma.subCategory.findMany({
            where: {
                category: category // Prisma handles undefined by ignoring the filter
            }
        });
    }
}
