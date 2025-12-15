import { Router } from "express";
import { LikeController } from "../controllers/like.controller";
import { customerAuthMiddleware } from "../middlewares/auth";

/**
 * Routes for handling Like-related API endpoints.
 * @author Batuhan Arslan
 */
export class LikeRoutes {
    public router: Router;
    private controller: LikeController;

    constructor(controller: LikeController) {
        this.controller = controller;
        this.router = Router();
        this.initializeRoutes();
    }

    /**
     * Initializes the routes for the Like resource.
     */
    private initializeRoutes() {
        this.router.post("/:id/like", customerAuthMiddleware, this.controller.toggleLike);
        this.router.get("/customers/:customerId/likes", customerAuthMiddleware, this.controller.getLikesByCustomer);
    }
}
