import { Router } from "express";
import { UserController } from "../controllers/user.controller";

export class UserRoutes {
    public router: Router;
    private controller: UserController;
    
    constructor(controller: UserController) {
        this.controller = controller;
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get("/getVolunteers", this.controller.getVolunteersHandler);
        this.router.delete("/deleteVolunteer", this.controller.deleteVolunteerHandler);
        // this.router.get("/count", requireActor(Actor.USER), this.controller.getUserCountHandler);
    } 
}
