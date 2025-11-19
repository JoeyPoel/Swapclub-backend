import { Router } from "express";
import { loginAdminHandler } from "../controllers/auth.controller";
import { authMiddleware } from "../middlewares/auth";

const router = Router();

router.post("/loginAdmin", authMiddleware, loginAdminHandler);

export default router;
