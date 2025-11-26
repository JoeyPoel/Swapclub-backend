"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatalogItemService = void 0;
class CatalogItemService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAllCatalogItems() {
        return await this.prisma.catalogItem.findMany();
    }
    async getCatalogItemById(id) {
        return await this.prisma.catalogItem.findUnique({
            where: { catalogItemId: id }
        });
    }
}
exports.CatalogItemService = CatalogItemService;
