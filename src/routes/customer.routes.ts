import { Router } from "express";
import { CustomerLookupByWalletHandler } from "../controllers/customer.controller"
import { requireActor } from "../middlewares/requireActor";
import {getCustomersHandler, deleteCustomerHandler, addCustomerHandler, editCustomerHandler} from "../controllers/customer.controller";

const router = Router();

router.post("/GetCustomerByWallet", requireActor("user"), CustomerLookupByWalletHandler);
router.get("/GetCustomerByWallet", CustomerLookupByWalletHandler);
router.get("/getCustomers", getCustomersHandler);
router.delete("/deleteCustomer", deleteCustomerHandler);
router.post("/addCustomer", addCustomerHandler);
router.put("/editCustomer", editCustomerHandler);

export default router;