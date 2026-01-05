import { Router } from "express";
import {CustomerLookupByWalletHandler, newAddCustomerHandler} from "../controllers/customer.controller"
import { requireActor } from "../middlewares/requireActor";
import {getCustomersHandler, deleteCustomerHandler, addCustomerHandler, editCustomerHandler} from "../controllers/customer.controller";
import { authMiddleware } from "../middlewares/auth";
import { requirePermissionLevel } from "../middlewares/requirePermissionLevel";
import { Permission } from "../types/permission";
import { Actor } from "../types/actor";

const router = Router();

router.post("/GetCustomerByWallet", authMiddleware, requireActor(Actor.USER), CustomerLookupByWalletHandler);
router.get("/GetCustomerByWallet", authMiddleware, requireActor(Actor.USER), CustomerLookupByWalletHandler);
router.get("/getCustomers", getCustomersHandler);
router.delete("/deleteCustomer", authMiddleware, requireActor(Actor.USER), requirePermissionLevel(Permission.ADMIN), deleteCustomerHandler);
router.post("/addCustomer", authMiddleware, requireActor(Actor.USER), addCustomerHandler);
router.post("/newAddCustomer", newAddCustomerHandler)
router.put("/editCustomer", authMiddleware, requireActor(Actor.USER), editCustomerHandler);

export default router;