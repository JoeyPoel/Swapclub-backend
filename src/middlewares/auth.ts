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

export type ActorType = "user" | "customer";
/**
 * Permission Levels:
 * 1: Owner
 * 2: Admin
 * 3: Volunteer
 */
export type PermissionLevel = 1 | 2 | 3

export interface JWTPayload {
    sub: string;
    type: ActorType
    email: string;
    permissionLevel?: PermissionLevel;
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

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        // return res.status(401).json({ error: "Missing authorization header" });
        return;
    }

    const token = authHeader.split(" ")[1];

    try {
        const payload = jwt.verify(token, JWT_SECRET) as { id: string };

        (req as any).user = { id: payload.id}
        console.log(req);
        next();
    } catch (err) {
        return res.status(401).json({ error: "Invalid or expired token" });
    }
}

/**
 * Creates a JWT when logging in.
 * @param payload are the claims which should be stored in the JWT.
 * Expires in: "7 days".
 * @author Rowen Zaal.
 */
export function createJWT(payload: JWTPayload): string {
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: "7d",
    });
}



