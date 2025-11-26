"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WalletRoutes = void 0;
const express_1 = require("express");
class WalletRoutes {
    constructor(pointActivityController) {
        this.pointActivityController = pointActivityController;
        this.router = (0, express_1.Router)();
        this.setRoutes();
    }
    setRoutes() {
        this.router.get("/pointActivity", this.pointActivityController.getPointActivity.bind(this.pointActivityController));
    }
}
exports.WalletRoutes = WalletRoutes;
