import { Router } from "express";
import { loginAdminHandler } from "../controllers/auth.controller";
import { CustomerLoginHandler } from "../controllers/auth.controller";

const router = Router();
//Route for logging admin in /api/auth/loginAdmin
router.post("/loginAdmin", loginAdminHandler);
router.post("/loginCustomer", CustomerLoginHandler.login);
router.get("/customer", CustomerLoginHandler.getProfile);

export default router;
