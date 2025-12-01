"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWT_EXPIRES_IN = exports.JWT_SECRET = exports.DATABASE_URL = exports.PORT = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
exports.DATABASE_URL = process.env.DATABASE_URL || "";
exports.JWT_SECRET = process.env.JWT_SECTRET || "devSecret";
//this is typed any because jwt expects a StringValue type but it is not publicly exported in the package so we cant use it
exports.JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";
