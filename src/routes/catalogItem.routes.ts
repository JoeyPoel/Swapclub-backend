import { Router } from "express";
import { CatalogItemController } from "../controllers/catalogItem.controller";

export class CatalogItemRoutes {
    public router: Router;
    private controller: CatalogItemController;

    constructor(controller: CatalogItemController) {
        this.controller = controller;
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get("/", this.controller.getAll);
        this.router.get("/:id", this.controller.getById);
    }
}
