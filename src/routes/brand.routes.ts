import { Router } from "express";
import { BrandController } from "../controllers/brand.controller";

export class BrandRoutes {
    public router: Router;

    constructor(private brandController: BrandController) {
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get("/", this.brandController.getBrands);
    }
}
