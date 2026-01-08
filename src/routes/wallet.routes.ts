import { Router } from "express";
import {PointActivityController} from "../controllers/pointActivity.controller";
import {WalletController} from "../controllers/wallet.controller";
import {authMiddleware} from "../middlewares/auth"
import {CustomerLogin} from "../services/customer.service";
import { requireActor } from "../middlewares/requireActor";
import { Actor } from "../types/actor";


/**
 * Routes of endpoints connected to the wallet are defined in this class.
 * @author Rowen Zaal.
 */
export class WalletRoutes {
    public router: Router = Router();

    public constructor(
        private walletController: WalletController,
        private pointActivityController: PointActivityController
    ) {
        this.setRoutes();
    }

    private setRoutes(): void {
        this.router.get(
            "/pointActivity",
            authMiddleware,
            requireActor(Actor.CUSTOMER),
            this.pointActivityController.getPointActivity.bind(this.pointActivityController)
        );

        this.router.get(
            "/:walletNumber/points",
            authMiddleware,
            requireActor(Actor.CUSTOMER),
            this.walletController.getWalletPointsById.bind(this.walletController)
        );

        this.router.get(
            "/me",
            authMiddleware,
            requireActor(Actor.CUSTOMER),
            async (req, res) => {
            try {
                const customerId = (req as any).user?.id; // JWT middleware zet req.user
                if (!customerId) return res.status(401).json({ error: "Unauthorized" });
                
                const customer = await CustomerLogin.getProfile(customerId);
                if (!customer) return res.status(404).json({ error: "Customer not found" });
        
                const walletPoints = await walletController.getWalletPointsById.bind(customer.walletNumber);
                return res.json(walletPoints);
            } catch (error: any) {
                return res.status(500).json({ error: error.message });
            }
        });

        this.router.get(
            "/stats",
            authMiddleware,
            requireActor(Actor.CUSTOMER),
            this.walletController.getWalletStatsById.bind(this.walletController)
        );
    }
}