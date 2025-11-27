"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
/**
 * this function checks if the request is performed with an auth token and verifies it
 * @author Joris Mioulet
 * @param req
 * @param res
 * @param next continues to the next middleware or route handler if suceeded
 * @returns
 */
function authMiddleware(req, res, next) {
    //get bearer fromthe headers
    const authHeader = req.headers.authorization;
    //if no auth header stop the execution of the function
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ error: "Missing authorization header" });
    }
    const token = authHeader.split(" ")[1];
    //verify the token past by tge user
    try {
        const payload = jsonwebtoken_1.default.verify(token, env_1.JWT_SECRET);
        req.user = {
            id: Number(payload.sub),
            email: payload.email,
        };
        next();
    }
    catch {
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}
