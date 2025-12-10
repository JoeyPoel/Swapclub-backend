import { Router } from "express";
import { ColorController } from "../controllers/color.controller";

export class ColorRoutes {
    public router: Router;

    constructor(private colorController: ColorController) {
        this.router = Router();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        this.router.get("/", this.colorController.getColors);
    }   
}
