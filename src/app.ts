import express from "express";
import cors from "cors";
import { RouteHandler } from "./routes";
import { errorHandler } from "./middlewares/errorHandler";
import { PointActivityRepository } from "./repositories/pointActivity.repository";
import { PointActivityService } from "./services/pointActivity.service";
import { PointActivityController } from "./controllers/pointActivity.controller";
import { ProductService } from "./services/product.service";
import { ProductController } from "./controllers/product.controller";
import prisma from "./config/prisma";
import { GradeController } from "./controllers/grade.controller";
import { GradingService } from "./services/grade.service";
import { GradeRepository } from "./repositories/grade.repository";


const app = express();

const pointActivityRepo = new PointActivityRepository();
const gradeRepository =  new GradeRepository()
const pointActivityService = new PointActivityService(pointActivityRepo);
const pointActivityController = new PointActivityController(pointActivityService);
const gradeService = new GradingService(gradeRepository);

const productService = new ProductService(prisma);
const productController = new ProductController(productService);
const gradeController = new GradeController(gradeService)

const serverDependencies = { pointActivityController, productController, gradeController };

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
