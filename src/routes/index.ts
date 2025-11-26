import { Router } from "express";
import authRoutes from "./auth.routes"
import customerRoutes from "./customer.routes"
import { WalletRoutes } from "./wallet.routes"
import { PointActivityController } from "../controllers/pointActivity.controller";
import { ProductController } from "../controllers/product.controller";
import { ProductRoutes } from "./product.routes";

// TODO: Expand this interface, add all controller classes.
export interface ServerDependencies {
    pointActivityController: PointActivityController;
    productController: ProductController;
}

export class RouteHandler {
    public constructor() { }

    public static handleRoutes(serverDependencies: ServerDependencies): Router {
        const router: Router = Router();
        router.use("/wallet", new WalletRoutes(serverDependencies.pointActivityController).router)

        router.use("/auth", authRoutes);
        router.use('/customer', customerRoutes);
        router.use("/products", new ProductRoutes(serverDependencies.productController).router);

        return router;
    }
}