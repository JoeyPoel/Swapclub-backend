import { Request, Response } from "express";
import { CatalogItemService } from "../services/catalogItem.service";

export class CatalogItemController {
    private catalogItemService: CatalogItemService;

    constructor(catalogItemService: CatalogItemService) {
        this.catalogItemService = catalogItemService;
    }

    public getAll = async (req: Request, res: Response): Promise<void> => {
        try {
            const items = await this.catalogItemService.getAllCatalogItems();
            res.status(200).json(items);
        } catch (error) {
            console.error("Error fetching catalog items:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    public getById = async (req: Request, res: Response): Promise<void> => {
        try {
            const { id } = req.params;
            const item = await this.catalogItemService.getCatalogItemById(id);
            if (!item) {
                res.status(404).json({ message: "Catalog item not found" });
                return;
            }
            res.status(200).json(item);
        } catch (error) {
            console.error("Error fetching catalog item:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
}
