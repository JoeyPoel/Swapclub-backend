import { Router } from "express";
import { loginAdminHandler } from "../controllers/auth.controller";

const router = Router();
//Route for logging admin in /api/auth/loginAdmin
router.post("/loginAdmin", loginAdminHandler);

export default router;
