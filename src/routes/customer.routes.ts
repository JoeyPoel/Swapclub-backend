import { Router } from "express";
import { CustomerController } from "../controllers/customer.controller";
import { requireActor } from "../middlewares/requireActor";
import { authMiddleware } from "../middlewares/auth";
import { requirePermissionLevel } from "../middlewares/requirePermissionLevel";
import { Permission } from "../types/permission";
import { Actor } from "../types/actor";

export class CustomerRoutes {
    public router: Router;
    private controller: CustomerController;
    
    constructor(controller: CustomerController) {
        this.controller = controller;
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.post("/getCustomerByWallet", requireActor(Actor.USER), this.controller.CustomerLookupByWalletHandler);
        this.router.get("/get", this.controller.getCustomersHandler);
        this.router.get("/count", this.controller.getCustomerCountHandler);
        this.router.delete("/delete", authMiddleware,  requireActor(Actor.USER), requirePermissionLevel(Permission.ADMIN), this.controller.deleteCustomerHandler);
        this.router.post("/add", authMiddleware,  requireActor(Actor.USER), this.controller.addCustomerHandler);
        this.router.put("/edit", authMiddleware,  requireActor(Actor.USER), this.controller.editCustomerHandler);
    }
} 

