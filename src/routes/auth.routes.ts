import { Router } from "express";
import { loginAdminHandler, me } from "../controllers/auth.controller";
import { CustomerLoginHandler } from "../controllers/auth.controller";
import {authMiddleware, customerAuthMiddleware} from "../middlewares/auth";

const router = Router();
//Route for logging admin in /api/auth/loginAdmin
router.post("/loginAdmin", loginAdminHandler);
router.post("/loginCustomer", CustomerLoginHandler.login);
router.get("/customer",customerAuthMiddleware ,CustomerLoginHandler.getCustomer);
router.get("/me", authMiddleware, me)

export default router;
