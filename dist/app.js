"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = require("./routes");
const errorHandler_1 = require("./middlewares/errorHandler");
const pointActivity_repository_1 = require("./repositories/pointActivity.repository");
const pointActivity_service_1 = require("./services/pointActivity.service");
const pointActivity_controller_1 = require("./controllers/pointActivity.controller");
const product_service_1 = require("./services/product.service");
const product_controller_1 = require("./controllers/product.controller");
const product_repository_1 = require("./repositories/product.repository");
const app = (0, express_1.default)();
const pointActivityRepo = new pointActivity_repository_1.PointActivityRepository();
const pointActivityService = new pointActivity_service_1.PointActivityService(pointActivityRepo);
const pointActivityController = new pointActivity_controller_1.PointActivityController(pointActivityService);
const productRepository = new product_repository_1.ProductRepository();
const productService = new product_service_1.ProductService(productRepository);
const productController = new product_controller_1.ProductController(productService);
const serverDependencies = { pointActivityController, productController };
app.use((0, cors_1.default)());
app.use(express_1.default.json());
//Simple health check endpoint to check if server is running
app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});
// API routes
app.use("/api", routes_1.RouteHandler.handleRoutes(serverDependencies));
//use error handler
app.use(errorHandler_1.errorHandler);
exports.default = app;
