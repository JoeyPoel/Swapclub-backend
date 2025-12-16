import { Request, Response, NextFunction } from "express";
import { JWT_SECRET } from "../config/env";
import { JWTPayload } from "./jwt";
import jwt from "jsonwebtoken";

/**
 * The optional middleware is used for the customer application.
 * This middleware doesn't throw a 401 error when a JWT is invalid.
 * @param req
 * @param res
 * @param next continues to the next middleware or route handler if succeeded
 */
export function optionalAuthMiddleware(
    req: Request,
    res: Response,
    next: NextFunction
) {
    // get bearer from the authorization header.
    const authHeader = req.headers.authorization;

    // if no auth header stop the execution of the function.
    if (!authHeader?.startsWith("Bearer ")) {
        req.user = undefined;
        return next();
    }

    // retrieve the payload of the token.
    const token: string = authHeader.split(" ")[1];

    try {
        req.user = jwt.verify(token, JWT_SECRET) as JWTPayload;
    } catch {
        req.user = undefined;
    }

    next();
}