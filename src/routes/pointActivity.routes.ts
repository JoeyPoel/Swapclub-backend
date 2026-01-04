import { Router } from "express";
import {PointActivityController} from "../controllers/pointActivity.controller";

export class PointActivityRoutes {
    public router: Router;
    private controller: PointActivityController;
    
    constructor(controller: PointActivityController) {
        this.controller = controller;
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get("/getTotalPointActivity", this.controller.getTotalPointActivityHandler);
        this.router.get("/getPointActivityByWallet",this.controller.getPointActivityByWalletHandler);
    }
}