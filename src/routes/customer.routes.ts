import { Router } from "express";
import { CustomerLookupByWalletHandler } from "../controllers/customer.controller"
import { requireActor } from "../middlewares/requireActor";

const router = Router();

router.post("/GetCustomerByWallet", requireActor("user"), CustomerLookupByWalletHandler);

export default router;
