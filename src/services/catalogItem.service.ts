import { PrismaClient, CatalogItem } from "@prisma/client";

export class CatalogItemService {
    private prisma: PrismaClient;

    constructor(prisma: PrismaClient) {
        this.prisma = prisma;
    }

    public async getAllCatalogItems(): Promise<CatalogItem[]> {
        return await this.prisma.catalogItem.findMany();
    }

    public async getCatalogItemById(id: string): Promise<CatalogItem | null> {
        return await this.prisma.catalogItem.findUnique({
            where: { catalogItemId: id }
        });
    }
}
