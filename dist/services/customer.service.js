"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetCustomerByWallet = GetCustomerByWallet;
const prisma_1 = __importDefault(require("../config/prisma"));
async function GetCustomerByWallet(input) {
    console.log("Input: ");
    console.log(input.wallet);
    const customer = await prisma_1.default.customer.findUnique({
        where: { walletNumber: input.wallet },
        include: {
            wallet: true,
        }
    });
    if (!customer) {
        const error = new Error("No customer found by the given wallet");
        error.status = 404;
        throw error;
    }
    return customer;
}
