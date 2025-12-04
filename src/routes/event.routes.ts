import { Router } from "express";
import { EventController } from "../controllers/event.controller";

/**
 * Defines the routing layer for event-related HTTP endpoints.
 * @author Abdullah Dasar
 */
export class EventRoutes {
    public router: Router;
    private controller: EventController;

    constructor(controller: EventController) {
        this.controller = controller;
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes(): void {
        this.router.get("/", this.controller.getAll);
    }
}
