import { Router } from "express";
import { getCustomersHandler} from "../controllers/customer.controller";
import { CustomerLookupByWalletHandler } from "../controllers/customer.controller"

const router = Router();

router.post("/GetCustomerByWallet", CustomerLookupByWalletHandler);
router.get("/getCustomers", getCustomersHandler);

export default router;