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
import { LikeRepository } from "./repositories/like.repository";
import { LikeService } from "./services/like.service";
import { LikeController } from "./controllers/like.controller";
import { EventRepository } from "./repositories/event.repository";
import { EventService } from "./services/event.service";
import { EventController } from "./controllers/event.controller";
import morgan from "morgan";
import { VERBOSE_LOGGING } from "./config/env";

console.log("DATABASE_URL:", process.env.DATABASE_URL);

const app = express();

const pointActivityRepo = new PointActivityRepository();
const pointActivityService = new PointActivityService(pointActivityRepo);
const pointActivityController = new PointActivityController(pointActivityService);

const productRepository = new ProductRepository();
const productService = new ProductService(productRepository);
const productController = new ProductController(productService);

const likeRepository = new LikeRepository();
const likeService = new LikeService(likeRepository);
const likeController = new LikeController(likeService);

const eventRepository = new EventRepository();
const eventService = new EventService(eventRepository);
const eventController = new EventController(eventService);

const serverDependencies = { pointActivityController, productController, likeController, eventController };

app.use(cors());
app.use(express.json());

// conditional request logging for development/verbose troubleshooting
if (VERBOSE_LOGGING) {
  // common gives concise colored output; use 'combined' for more details
  app.use(morgan("common"));
  console.log("Verbose request logging enabled (morgan)");
}

//Simple health check endpoint to check if server is running
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// API routes
app.use("/api", RouteHandler.handleRoutes(serverDependencies));

//use error handler
app.use(errorHandler)

export default app;
