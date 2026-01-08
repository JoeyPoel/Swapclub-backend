import { Request, Response, NextFunction } from "express";
import { PermissionLevel } from "../types/permission";

/**
 * Middleware that authorizes requests based on the minimum required permission level.
 * The authenticated user must have at least this permission level.
 * @param minLevel is the required permission level:
 * 1 = Owner
 * 2 = Admin
 * 3 = Volunteer
 * @author Rowen Zaal.
 */
export function requirePermissionLevel(minLevel: PermissionLevel) {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({ error: "Not authenticated" });
        }

        if (!req.user.permissionLevel) {
            return res.status(403).json({ error: "No permission level assigned" });
        }

        if (req.user.permissionLevel > minLevel) {
            return res.status(403).json({ error: "Forbidden" });
        }

        next();
    };
}