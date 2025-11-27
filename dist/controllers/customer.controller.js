"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustomerLookupByWalletHandler = CustomerLookupByWalletHandler;
const customer_service_1 = require("../services/customer.service");
async function CustomerLookupByWalletHandler(req, res, next) {
    try {
        const { wallet } = req.body;
        if (!wallet) {
            return res.status(400).json({ error: "The wallet is required" });
        }
        const result = await (0, customer_service_1.GetCustomerByWallet)({ wallet });
        res.json(result);
    }
    catch (err) {
        next(err);
    }
}
