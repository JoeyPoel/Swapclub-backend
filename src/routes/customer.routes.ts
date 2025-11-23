import { Router } from "express";
import { CustomerLookupByWalletHandler } from "../controllers/customer.controller"

const router = Router();

router.post("/GetCustomerByWallet", CustomerLookupByWalletHandler);

export default router;
