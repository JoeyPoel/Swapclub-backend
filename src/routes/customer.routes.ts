import { Router } from "express";
import { getCustomersHandler} from "../controllers/customer.controller";

const router = Router();
//Route for logging admin in /api/customer/...
router.get("/getCustomers", getCustomersHandler);
export default router;
