import { Router } from "express";
import { ProductController } from "../controllers/product.controller";

export class ProductRoutes {
    public router: Router;
    private controller: ProductController;

    constructor(controller: ProductController) {
        this.controller = controller;
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get("/", this.controller.getAll);
        this.router.get("/count", this.controller.getProductCount); 
        this.router.get("/countByWallet", this.controller.getProductCountByWalletNumber);
        this.router.get("/getByWallet", this.controller.getProductsByWalletNumber);
        this.router.get("/:id", this.controller.getById);
        this.router.post("/", this.controller.postProduct)
        this.router.post("/publish", this.controller.publishProduct);
    }
}
