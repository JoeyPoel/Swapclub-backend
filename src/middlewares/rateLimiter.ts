import { rateLimit } from "express-rate-limit";
import {
    CHAT_RATE_LIMIT_WINDOW_MS,
    CHAT_RATE_LIMIT_MAX_REQUESTS
} from "../config/env";

/**
 * Stricter rate limiter specifically for the chatbot endpoint.
 * This helps prevent expensive AI token consumption by bots or abusers.
 */
export const chatLimiter = rateLimit({
    windowMs: CHAT_RATE_LIMIT_WINDOW_MS,
    limit: CHAT_RATE_LIMIT_MAX_REQUESTS,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: {
        error: "Too many chat messages. Please wait a moment before trying again.",
    },
});
