import { Request, Response, NextFunction } from "express";
import { ActorType } from "../types/actor";

/**
 * Middleware that authorizes requests based on the actor type in the JWT.
 * Allows the request only if the authenticated actor matches the required type.
 * @param type is the required actor type ("user" or "customer").
 * @author Rowen Zaal.
 */
export function requireActor(type: ActorType) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({ error: "Not authenticated" });
        }

        if (req.user.type !== type) {
            return res.status(403).json({ error: "Forbidden" });
        }

        next();
    };
}