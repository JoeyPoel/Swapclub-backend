import { Router } from "express";
import {PointActivityController} from "../controllers/pointActivity.controller";

/**
 * Routes of endpoints connected to the wallet are defined in this class.
 * @author Rowen Zaal.
 */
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