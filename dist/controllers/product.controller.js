"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
class ProductController {
    constructor(productService) {
        this.getAll = async (req, res) => {
            try {
                const items = await this.productService.getAllProducts();
                res.status(200).json(items);
            }
            catch (error) {
                console.error("Error fetching products:", error);
                res.status(500).json({ message: "Internal server error" });
            }
        };
        this.getById = async (req, res) => {
            try {
                const { id } = req.params;
                const item = await this.productService.getProductById(id);
                if (!item) {
                    res.status(404).json({ message: "Product not found" });
                    return;
                }
                res.status(200).json(item);
            }
            catch (error) {
                console.error("Error fetching product:", error);
                res.status(500).json({ message: "Internal server error" });
            }
        };
        this.productService = productService;
    }
}
exports.ProductController = ProductController;
