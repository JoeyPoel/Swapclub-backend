import { Router } from "express";
import { ProductController } from "../controllers/product.controller";
import { authMiddleware } from "../middlewares/auth";
import { requireActor } from "../middlewares/requireActor";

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
        this.router.get("/:id", this.controller.getById);
        this.router.post("/", authMiddleware, requireActor("user"), this.controller.postProduct)
        this.router.post("/publish", authMiddleware, requireActor("user"), this.controller.publishProduct);
    }
}
