import { Router } from "express";
import { loginAdminHandler } from "../controllers/auth.controller";
import { CustomerLoginHandler } from "../controllers/auth.controller";
import {customerAuthMiddleware} from "../middlewares/auth";

const router = Router();
//Route for logging admin in /api/auth/loginAdmin
router.post("/loginAdmin", loginAdminHandler);
router.post("/loginCustomer", CustomerLoginHandler.login);
router.get("/customer",customerAuthMiddleware ,CustomerLoginHandler.getCustomer);

export default router;
