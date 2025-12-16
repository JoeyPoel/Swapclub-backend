/**
 * @author Joris Mioulet
 */
import { Router } from "express";
import { GradeController } from "../controllers/grade.controller";
import { authMiddleware } from "../middlewares/auth";
import { requireActor } from "../middlewares/requireActor";
import { Actor } from "../types/actor";

export class GradeRoutes {
    public router: Router = Router();
//constructor that inits controller and routes
    public constructor(private gradeController: GradeController) {
        this.setRoutes();
    }
// set POST /api/grades/ to createGrade function
private setRoutes(): void {
        this.router.post(
            "/",
            authMiddleware,
            requireActor(Actor.USER),
            this.gradeController.createGrade.bind(this.gradeController)
        );
    }
}
