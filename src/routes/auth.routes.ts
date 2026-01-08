import { Router } from "express";
import { loginAdminHandler, me } from "../controllers/auth.controller";
import { CustomerLoginHandler } from "../controllers/auth.controller";
import { authMiddleware, } from "../middlewares/auth";
import { requireActor } from "../middlewares/requireActor";
import { optionalAuthMiddleware } from "../middlewares/optionalAuth";
import { Actor } from "../types/actor";


const router = Router();
//Route for logging admin in /api/auth/loginAdmin
router.post("/loginAdmin", loginAdminHandler);
router.post("/loginCustomer", CustomerLoginHandler.login);
router.get("/me", optionalAuthMiddleware, me)
router.get("/customers/me", authMiddleware, requireActor(Actor.CUSTOMER), CustomerLoginHandler.getCustomer);

export default router;
