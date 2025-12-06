import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env";

export interface AuthRequest extends Request {
  user?: {
    sub: string;
    email: string;
    permissionLevel: number;
  };
}
/**
 * this function checks if the request is performed with an auth token and verifies it
 * @author Joris Mioulet
 * @param req 
 * @param res 
 * @param next continues to the next middleware or route handler if suceeded
 * @returns 
 */
export function authMiddleware(
  req: AuthRequest,
  res: Response,
  next: NextFunction
) {
  //get bearer fromthe headers
  const authHeader = req.headers.authorization;
  //if no auth header stop the execution of the function
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing authorization header" });
  }

  const token = authHeader.split(" ")[1];
  //verify the token past by tge user
  try {
    const payload = jwt.verify(token, JWT_SECRET) as unknown as {
      sub: string;
      email: string;
      permissionLevel: number
    };

    req.user = {
      sub: payload.sub,
      email: payload.email,
      permissionLevel: payload.permissionLevel
    };

    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

export interface CustomerAuthRequest extends Request {
    customerId?: string;
}

export function customerAuthMiddleware(
    req: CustomerAuthRequest,
    res: Response,
    next: NextFunction
) {
    const authHeader = req.headers.authorization;
    console.log("Authorization header:", authHeader); // <-- check hier

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        console.log("Missing or invalid Authorization header");
        return res.status(401).json({ error: "Missing authorization header" });
    }

    const token = authHeader.split(" ")[1];
    console.log("Extracted token:", token); // <-- check hier

    try {
        const payload = jwt.verify(token, JWT_SECRET) as { id: string };
        console.log("Decoded payload:", payload); // <-- check hier

        req.user = { id: payload.id}
        next();
    } catch (err) {
        console.log("Token verification failed:", err);
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}




