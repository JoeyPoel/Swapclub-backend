import { Router } from "express";
import {getCustomersHandler, deleteCustomerHandler, addCustomerHandler, editCustomerHandler} from "../controllers/customer.controller";
import {CustomerLookupByWalletHandler } from "../controllers/customer.controller"

const router = Router();

router.get("/GetCustomerByWallet", CustomerLookupByWalletHandler);
router.get("/getCustomers", getCustomersHandler);
router.delete("/deleteCustomer", deleteCustomerHandler);
router.post("/addCustomer", addCustomerHandler);
router.put("/editCustomer", editCustomerHandler);

export default router;