import { Router } from "express";

import {PointActivityController} from "../controllers/pointActivity.controller";

export class WalletRoutes {
    public router: Router = Router();

    public constructor(private pointActivityController: PointActivityController) {
        this.setRoutes();
    }

    private setRoutes(): void {
        this.router.get(
            "/pointActivity",
            this.pointActivityController.getPointActivity.bind(this.pointActivityController)
        );
    }
}