"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RouteHandler = void 0;
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("./auth.routes"));
const customer_routes_1 = __importDefault(require("./customer.routes"));
const wallet_routes_1 = require("./wallet.routes");
const product_routes_1 = require("./product.routes");
class RouteHandler {
    constructor() { }
    /**
     * Registers all route modules for the API.
     * Each module receives its required controller class via ServerDependencies.
     * @returns a configured Express router.
     * @author Rowen Zaal.
     */
    static handleRoutes(serverDependencies) {
        const router = (0, express_1.Router)();
        router.use("/wallet", new wallet_routes_1.WalletRoutes(serverDependencies.pointActivityController).router);
        router.use("/auth", auth_routes_1.default);
        router.use('/customer', customer_routes_1.default);
        router.use("/products", new product_routes_1.ProductRoutes(serverDependencies.productController).router);
        return router;
    }
}
exports.RouteHandler = RouteHandler;
