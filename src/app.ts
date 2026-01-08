import express from "express";
import cors from "cors";
import { RouteHandler } from "./routes";
import { errorHandler } from "./middlewares/errorHandler";
import { PointActivityRepository } from "./repositories/pointActivity.repository";
import { PointActivityService } from "./services/pointActivity.service";
import { PointActivityController } from "./controllers/pointActivity.controller";
import { ProductService } from "./services/product.service";
import { ProductController } from "./controllers/product.controller";
import { GradeController } from "./controllers/grade.controller";
import { GradingService } from "./services/grade.service";
import { GradeRepository } from "./repositories/grade.repository";

import { ProductRepository } from "./repositories/product.repository";
import { LikeRepository } from "./repositories/like.repository";
import { LikeService } from "./services/like.service";
import { LikeController } from "./controllers/like.controller";
import { EventRepository } from "./repositories/event.repository";
import { EventService } from "./services/event.service";
import { EventController } from "./controllers/event.controller";
import { SubCategoryRepository } from "./repositories/subcategory.repository";
import { SubCategoryController } from "./controllers/subcategory.controller";
import { ColorRepository } from "./repositories/color.repository";
import { ColorController } from "./controllers/color.controller";
import { BrandRepository } from "./repositories/brand.repository";
import { BrandController } from "./controllers/brand.controller";
import { CustomerController } from "./controllers/customer.controller";
import { CustomerRepository } from "./repositories/customer.repository";
import { CustomerService } from "./services/customer.service";
import { SwapController } from "./controllers/swap.controller";
import { SwapRepository } from "./repositories/swap.repository";
import { SwapService } from "./services/swap.service";
import { UserController } from "./controllers/user.controller";
import { UserRepository } from "./repositories/user.repository";
import { UserService } from "./services/user.service";
import morgan from "morgan";
import { VERBOSE_LOGGING } from "./config/env";
import { WalletRepository } from "./repositories/wallet.repository";
import { WalletService } from "./services/wallet.service";
import { WalletController } from "./controllers/wallet.controller";

console.log("DATABASE_URL:", process.env.DATABASE_URL);

const app = express();

const walletRepository = new WalletRepository();
const walletService = new WalletService(walletRepository);
const walletController = new WalletController(walletService);

const pointActivityRepo = new PointActivityRepository();
const pointActivityService = new PointActivityService(pointActivityRepo);
const pointActivityController = new PointActivityController(pointActivityService);

const customerRepository = new CustomerRepository();
const customerService = new CustomerService(customerRepository);
const customerController = new CustomerController(customerService);

const gradeRepository = new GradeRepository()
const gradeService = new GradingService(gradeRepository);
const gradeController = new GradeController(gradeService)

const productRepository = new ProductRepository();
const productService = new ProductService(productRepository);
const productController = new ProductController(productService);

const likeRepository = new LikeRepository();
const likeService = new LikeService(likeRepository);
const likeController = new LikeController(likeService);

const eventRepository = new EventRepository();
const eventService = new EventService(eventRepository);
const eventController = new EventController(eventService);

const subCategoryRepository = new SubCategoryRepository();
const subCategoryController = new SubCategoryController(subCategoryRepository);

const swapRepository = new SwapRepository();
const swapService = new SwapService(swapRepository);
const swapController = new SwapController(swapService);

const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

const colorRepository = new ColorRepository();
const colorController = new ColorController(colorRepository);

const brandRepository = new BrandRepository();
const brandController = new BrandController(brandRepository);



const serverDependencies = { walletController, pointActivityController, productController, likeController, eventController, gradeController, subCategoryController, colorController, brandController, customerController, swapController, userController };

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
