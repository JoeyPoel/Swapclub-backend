import { Router } from "express";
import authRoutes from "./auth.routes"
import { UserRoutes } from "./user.routes"
import { UserController } from "../controllers/user.controller";
import { CustomerRoutes } from "./customer.routes"
import { CustomerController } from "../controllers/customer.controller";
import { WalletRoutes } from "./wallet.routes"
import { PointActivityController } from "../controllers/pointActivity.controller";
import { ProductController } from "../controllers/product.controller";
import { ProductRoutes } from "./product.routes";
import { GradeController } from "../controllers/grade.controller";
import { GradeRoutes } from "./grade.routes";
import { LikeController } from "../controllers/like.controller";
import { LikeRoutes } from "./like.routes";
import { EventController } from "../controllers/event.controller";
import { EventRoutes } from "./event.routes";
import { SubCategoryController } from "../controllers/subcategory.controller";
import { SubCategoryRoutes } from "./subcategory.routes";
import { SwapRoutes } from "./swap.routes";
import { SwapController } from "../controllers/swap.controller";
import { ColorController } from "../controllers/color.controller";
import { ColorRoutes } from "./color.routes";
import { BrandController } from "../controllers/brand.controller";
import { BrandRoutes } from "./brand.routes";
import { PointActivityRoutes } from "./pointActivity.routes";
import { WalletController } from "../controllers/wallet.controller";


// TODO: Expand this interface, add other controller classes.
export interface ServerDependencies {
    walletController: WalletController;
    pointActivityController: PointActivityController;
    productController: ProductController;
    gradeController: GradeController;
    likeController: LikeController;
    eventController: EventController;
    subCategoryController: SubCategoryController;
    swapController: SwapController;
    colorController: ColorController;
    brandController: BrandController;
    customerController: CustomerController;
    userController: UserController;
}

export class RouteHandler {
    public constructor() { }

    /**
     * Registers all route modules for the API.
     * Each module receives its required controller class via ServerDependencies.
     * @returns a configured Express router.
     * @author Rowen Zaal.
     */
    public static handleRoutes(serverDependencies: ServerDependencies): Router {
        const router: Router = Router();
        router.use("/wallet", new WalletRoutes(serverDependencies.walletController, serverDependencies.pointActivityController).router)
        router.use("/auth", authRoutes);
        router.use('/customer', new CustomerRoutes(serverDependencies.customerController).router);
        router.use("/users", new UserRoutes(serverDependencies.userController).router);
        router.use("/products", new ProductRoutes(serverDependencies.productController).router);
        router.use("/grades", new GradeRoutes(serverDependencies.gradeController).router);
        router.use("/likes", new LikeRoutes(serverDependencies.likeController).router);
        router.use("/events", new EventRoutes(serverDependencies.eventController).router);
        router.use("/subcategories", new SubCategoryRoutes(serverDependencies.subCategoryController).router);
        router.use("/swaps", new SwapRoutes(serverDependencies.swapController).router);
        router.use("/colors", new ColorRoutes(serverDependencies.colorController).router);
        router.use("/brands", new BrandRoutes(serverDependencies.brandController).router);
        router.use("/point-activity", new PointActivityRoutes(serverDependencies.pointActivityController).router);

        return router;
    }
}