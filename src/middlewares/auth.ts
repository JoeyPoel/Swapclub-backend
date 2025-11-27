import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env";

export interface AuthRequest extends Request {
  employee?: {
    id: number;
    email: string;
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
  //verify the token past by tge employee
  try {
    const payload = jwt.verify(token, JWT_SECRET) as unknown as {
      sub: number;
      email: string;
    };

    req.employee = {
      id: Number(payload.sub),
      email: payload.email,
    };

    next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}
