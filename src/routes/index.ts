import { Router } from "express";
import authRoutes from "./auth.routes"
import customerRoutes from "./customer.routes"
import { WalletRoutes } from "./wallet.routes"
import { PointActivityController } from "../controllers/pointActivity.controller";
import { CatalogItemController } from "../controllers/catalogItem.controller";
import { CatalogItemRoutes } from "./catalogItem.routes";

// TODO: Expand this interface, add all controller classes.
export interface ServerDependencies {
    pointActivityController: PointActivityController;
    catalogItemController: CatalogItemController;
}

export class RouteHandler {
    public constructor() { }

    public static handleRoutes(serverDependencies: ServerDependencies): Router {
        const router: Router = Router();
        router.use("/wallet", new WalletRoutes(serverDependencies.pointActivityController).router)

        router.use("/auth", authRoutes);
        router.use('/customer', customerRoutes);
        router.use("/catalog-items", new CatalogItemRoutes(serverDependencies.catalogItemController).router);

        return router;
    }
}