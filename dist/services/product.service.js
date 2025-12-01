"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
class ProductService {
    constructor(productRepository) {
        this.productRepository = productRepository;
    }
    async getAllProducts() {
        return await this.productRepository.getAllProducts();
    }
    async getProductById(id) {
        return await this.productRepository.getProductById(id);
    }
}
exports.ProductService = ProductService;
