/**
 * @author Joris Mioulet
 */
import { Router } from "express";
import { GradeController } from "../controllers/grade.controller";
import { authMiddleware } from "../middlewares/auth";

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
            this.gradeController.createGrade.bind(this.gradeController)
        );
    }
}
