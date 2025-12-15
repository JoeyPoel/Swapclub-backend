import { Router } from "express";
import { loginAdminHandler, me } from "../controllers/auth.controller";
import { CustomerLoginHandler } from "../controllers/auth.controller";
import {authMiddleware, } from "../middlewares/auth";
import { requireActor } from "../middlewares/requireActor";

const router = Router();
//Route for logging admin in /api/auth/loginAdmin
router.post("/loginAdmin", loginAdminHandler);
router.post("/loginCustomer", CustomerLoginHandler.login);
router.get("/me", authMiddleware, me)
router.get("/customers/me", authMiddleware , requireActor("customer"), CustomerLoginHandler.getCustomer);

export default router;
