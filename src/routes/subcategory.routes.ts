import { Router } from "express";
import { SubCategoryController } from "../controllers/subcategory.controller";

export class SubCategoryRoutes {
    public router: Router;

    constructor(private subCategoryController: SubCategoryController) {
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get("/", this.subCategoryController.getSubCategories);
    }
}
