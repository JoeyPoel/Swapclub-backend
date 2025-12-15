import { Router } from "express";
import { CustomerLookupByWalletHandler } from "../controllers/customer.controller"
import { requireActor } from "../middlewares/requireActor";
import {getCustomersHandler, deleteCustomerHandler, addCustomerHandler, editCustomerHandler} from "../controllers/customer.controller";
import { authMiddleware } from "../middlewares/auth";

const router = Router();

router.post("/GetCustomerByWallet", requireActor("user"), CustomerLookupByWalletHandler);
router.get("/GetCustomerByWallet", CustomerLookupByWalletHandler);
router.get("/getCustomers", getCustomersHandler);
router.delete("/deleteCustomer", authMiddleware, requireActor("user"), deleteCustomerHandler);
router.post("/addCustomer", authMiddleware, requireActor("user"), addCustomerHandler);
router.put("/editCustomer", authMiddleware, requireActor("user"), editCustomerHandler);

export default router;