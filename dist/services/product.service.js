"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
class ProductService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getAllProducts() {
        return await this.prisma.product.findMany();
    }
    async getProductById(id) {
        return await this.prisma.product.findUnique({
            where: { licensePlate: id }
        });
    }
}
exports.ProductService = ProductService;
