import express from "express";
import cors from "cors";
import routes from "./routes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(cors());
app.use(express.json());
//use error handler
app.use(errorHandler)

//Simple health check endpoint to check if server is running
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// API routes
app.use("/api", routes);

export default app;
