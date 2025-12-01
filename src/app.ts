import express from "express";
import cors from "cors";
import { RouteHandler } from "./routes";
import { errorHandler } from "./middlewares/errorHandler";
import { PointActivityRepository } from "./repositories/pointActivity.repository";
import { PointActivityService } from "./services/pointActivity.service";
import { PointActivityController } from "./controllers/pointActivity.controller";
import { ProductService } from "./services/product.service";
import { ProductController } from "./controllers/product.controller";
import { ProductRepository } from "./repositories/product.repository";

const app = express();

const pointActivityRepo = new PointActivityRepository();
const pointActivityService = new PointActivityService(pointActivityRepo);
const pointActivityController = new PointActivityController(pointActivityService);

const productRepository = new ProductRepository();
const productService = new ProductService(productRepository);
const productController = new ProductController(productService);

const serverDependencies = { pointActivityController, productController };

app.use(cors());
app.use(express.json());

//Simple health check endpoint to check if server is running
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// API routes
app.use("/api", RouteHandler.handleRoutes(serverDependencies));

//use error handler
app.use(errorHandler)

export default app;
