import { Router } from "express";
import { loginAdminHandler } from "../controllers/auth.controller";

const router = Router();

router.post("/loginAdmin", loginAdminHandler);

export default router;
