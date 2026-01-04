import { Router } from "express";
import { SwapController } from "../controllers/swap.controller";

export class SwapRoutes {
    public router: Router;
    private controller: SwapController; 
    
    constructor(controller: SwapController) {
        this.controller = controller;
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get("/history/:customerId", this.controller.getSwapHistoryOfCustomer);
    } 
}
