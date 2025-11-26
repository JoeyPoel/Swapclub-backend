import express from "express";
import cors from "cors";
import { RouteHandler } from "./routes";
import { errorHandler } from "./middlewares/errorHandler";
import { PrismaClient } from "@prisma/client";
import { PointActivityRepository } from "./repositories/pointActivity.repository";
import { PointActivityService } from "./services/pointActivity.service";
import { PointActivityController } from "./controllers/pointActivity.controller";
import { CatalogItemService } from "./services/catalogItem.service";
import { CatalogItemController } from "./controllers/catalogItem.controller";

const app = express();
const prisma: PrismaClient = new PrismaClient();

const pointActivityRepo = new PointActivityRepository(prisma);
const pointActivityService = new PointActivityService(pointActivityRepo);
const pointActivityController = new PointActivityController(pointActivityService);

const catalogItemService = new CatalogItemService(prisma);
const catalogItemController = new CatalogItemController(catalogItemService);

const serverDependencies = { pointActivityController, catalogItemController };

app.use(cors());
app.use(express.json());
//use error handler
app.use(errorHandler)

//Simple health check endpoint to check if server is running
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// API routes
app.use("/api", RouteHandler.handleRoutes(serverDependencies));

export default app;
