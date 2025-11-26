"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatalogItemRoutes = void 0;
const express_1 = require("express");
class CatalogItemRoutes {
    constructor(controller) {
        this.controller = controller;
        this.router = (0, express_1.Router)();
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.get("/", this.controller.getAll);
        this.router.get("/:id", this.controller.getById);
    }
}
exports.CatalogItemRoutes = CatalogItemRoutes;
