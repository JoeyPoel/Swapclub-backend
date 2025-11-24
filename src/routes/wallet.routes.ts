import { Router } from "express"
import {pointActivityController} from "../controllers/pointActivity.controller";

const router: Router = Router();

router.get("/pointActivity", pointActivityController)

export default router;