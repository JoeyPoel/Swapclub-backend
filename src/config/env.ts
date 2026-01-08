import dotenv from "dotenv";
import { Secret } from "jsonwebtoken";

dotenv.config();

export const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
export const DATABASE_URL = process.env.DATABASE_URL || "";
// fixed typo: JWT_SECRET (was JWT_SECTRET in env)
export const JWT_SECRET: Secret = process.env.JWT_SECRET || "devSecret";
// this is typed any because jwt expects a StringValue type but it is not publicly exported in the package so we cant use it
export const JWT_EXPIRES_IN: any = process.env.JWT_EXPIRES_IN || "1h";
// control verbose logging (set to "true" to enable request logging)
export const VERBOSE_LOGGING = (process.env.VERBOSE_LOGGING || "false").toLowerCase() === "true";

// Rate limiting
export const CHAT_RATE_LIMIT_WINDOW_MS = Number(process.env.CHAT_RATE_LIMIT_WINDOW_MS) || 1 * 60 * 1000;
export const CHAT_RATE_LIMIT_MAX_REQUESTS = Number(process.env.CHAT_RATE_LIMIT_MAX_REQUESTS) || 10;
