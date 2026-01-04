import { Router } from "express";
import {CustomerController} from "../controllers/customer.controller";

export class CustomerRoutes {
    public router: Router;
    private controller: CustomerController;
    
    constructor(controller: CustomerController) {
        this.controller = controller;
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get("/getCustomerByWallet", this.controller.CustomerLookupByWalletHandler);
        this.router.get("/get", this.controller.getCustomersHandler);
        this.router.get("/count", this.controller.getCustomerCountHandler);
        this.router.delete("/delete", this.controller.deleteCustomerHandler);
        this.router.post("/add", this.controller.addCustomerHandler);
        this.router.put("/edit", this.controller.editCustomerHandler);
    }
} 