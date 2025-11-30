"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRepository = void 0;
const prisma_1 = __importDefault(require("../config/prisma"));
const AppError_1 = require("../errors/AppError");
class ProductRepository {
    /**
     * Retrieves all products from the prisma database.
     * @throws InternalServerError if the retrieval fails.
     * @returns a Promise with an array of products.
     */
    async getAllProducts() {
        try {
            return await prisma_1.default.product.findMany();
        }
        catch (error) {
            throw new AppError_1.InternalServerError("Failed to retrieve products.");
        }
    }
    /**
     * Retrieves a product by id from the prisma database.
     * @param id is the licensePlate of the product.
     * @throws InternalServerError if the retrieval fails.
     * @returns a Promise with the product or null.
     */
    async getProductById(id) {
        try {
            return await prisma_1.default.product.findUnique({
                where: { licensePlate: id }
            });
        }
        catch (error) {
            throw new AppError_1.InternalServerError("Failed to retrieve product.");
        }
    }
}
exports.ProductRepository = ProductRepository;
