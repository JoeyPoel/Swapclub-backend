"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatalogItemController = void 0;
class CatalogItemController {
    constructor(catalogItemService) {
        this.getAll = async (req, res) => {
            try {
                const items = await this.catalogItemService.getAllCatalogItems();
                res.status(200).json(items);
            }
            catch (error) {
                console.error("Error fetching catalog items:", error);
                res.status(500).json({ message: "Internal server error" });
            }
        };
        this.getById = async (req, res) => {
            try {
                const { id } = req.params;
                const item = await this.catalogItemService.getCatalogItemById(id);
                if (!item) {
                    res.status(404).json({ message: "Catalog item not found" });
                    return;
                }
                res.status(200).json(item);
            }
            catch (error) {
                console.error("Error fetching catalog item:", error);
                res.status(500).json({ message: "Internal server error" });
            }
        };
        this.catalogItemService = catalogItemService;
    }
}
exports.CatalogItemController = CatalogItemController;
