import { JWT_SECRET } from "../config/env";
import jwt from "jsonwebtoken";

/**
 * Permission Levels:
 * 1: Owner
 * 2: Admin
 * 3: Volunteer
 */
export type PermissionLevel = 1 | 2 | 3
export type ActorType = "user" | "customer";

export interface JWTPayload {
    sub: string;
    type: ActorType
    email: string;
    permissionLevel?: PermissionLevel;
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
