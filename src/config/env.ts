import dotenv from "dotenv";
import { Secret } from "jsonwebtoken";

dotenv.config();

export const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
export const DATABASE_URL = process.env.DATABASE_URL || "";
export const JWT_SECRET : Secret = process.env.JWT_SECTRET || "devSecret";
//this is typed any because jwt expects a StringValue type but it is not publicly exported in the package so we cant use it
export const JWT_EXPIRES_IN: any = process.env.JWT_EXPIRES_IN || "1h";
