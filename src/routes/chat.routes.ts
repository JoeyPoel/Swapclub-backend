import { Router } from "express";
import { ChatController } from "../controllers/chat.controller";
import { authMiddleware } from "../middlewares/auth";
import { chatLimiter } from "../middlewares/rateLimiter";

export class ChatRoutes {
    public router: Router;
    private controller: ChatController;

    constructor() {
        this.router = Router();
        this.controller = new ChatController();
        this.initializeRoutes();
    }

    private initializeRoutes() {
        // Protect the chat endpoint with authMiddleware if needed, or leave public.
        // Given it consumes OpenAI credits, auth is recommended.
        this.router.post("/", chatLimiter, this.controller.chat);
    }
}
