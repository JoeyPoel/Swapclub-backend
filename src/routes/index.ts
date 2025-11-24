import { Router } from "express";
import authRoutes  from "./auth.routes"
import customerRoutes from "./customer.routes"
import walletRoutes from "./wallet.routes"

const router = Router();

router.use("/auth", authRoutes);
router.use('/customer', customerRoutes);
router.use("/wallet", walletRoutes);

export default router;