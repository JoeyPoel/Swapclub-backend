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
        this.router.get("/getCustomers", this.controller.getCustomersHandler);
        this.router.delete("/deleteCustomer", this.controller.deleteCustomerHandler);
        this.router.post("/addCustomer", this.controller.addCustomerHandler);
        this.router.put("/editCustomer", this.controller.editCustomerHandler);
    }
}