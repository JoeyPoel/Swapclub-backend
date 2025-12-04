import { Router } from "express";
import { LikeController } from "../controllers/like.controller";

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
        this.router.post("/:id/like", this.controller.toggleLike);
        this.router.get("/users/:userId/likes", this.controller.getLikesByUser);
    }
}
