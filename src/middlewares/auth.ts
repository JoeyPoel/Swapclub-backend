import { Request, Response, NextFunction } from "express";
import { JWT_SECRET } from "../config/env";
import { JWTPayload } from "./jwt";
import jwt from "jsonwebtoken";

/**
 * this function checks if the request is performed with an auth token and verifies it
 * @author Joris Mioulet
 * @param req 
 * @param res 
 * @param next continues to the next middleware or route handler if suceeded
 * @returns 
 */
export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
    // get bearer from the authorization header.
    const authHeader = req.headers.authorization;

    // if no auth header stop the execution of the function.
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({error: "Missing authorization header"});
    }

    // retrieve the payload of the token.
    const token: string = authHeader.split(" ")[1];

    try {
        req.user = jwt.verify(token, JWT_SECRET) as JWTPayload
        next();
    } catch {
        return res.status(401).json({error: "Invalid or expired token"});
    }
}