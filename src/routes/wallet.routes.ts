import { Router } from "express";
import {PointActivityController} from "../controllers/pointActivity.controller";
import {WalletController} from "../controllers/wallet.controller";
import { customerAuthMiddleware } from "../middlewares/auth"
import {CustomerLogin} from "../services/customer.service";

/**
 * Routes of endpoints connected to the wallet are defined in this class.
 * @author Rowen Zaal.
 */

const walletController = new WalletController();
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

        this.router.get(
            "/:walletNumber/points",
            walletController.getWalletPointsById.bind(walletController)
        );

        this.router.get("/me", customerAuthMiddleware, async (req, res) => {
            try {
                const customerId = req.user?.id; // JWT middleware zet req.user
                console.log(customerId);
                if (!customerId) return res.status(401).json({ error: "Unauthorized" });

                const customer = await CustomerLogin.getProfile(customerId);
                console.log(customer);

                const points = await walletController.getWalletPointsByCustomerId(customer!.walletNumber); // aanroepen met id
                console.log(points);
                return res.json({ points });
            } catch (error: any) {
                return res.status(500).json({ error: error.message });
            }
        });
    }

}