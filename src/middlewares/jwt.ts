import {JWT_EXPIRES_IN, JWT_SECRET } from "../config/env";
import jwt from "jsonwebtoken";
import { PermissionLevel } from "../types/permission";
import { ActorType } from "../types/actor";

export interface JWTPayload {
    sub: string;
    type: ActorType
    email: string;
    permissionLevel?: PermissionLevel;
}

const expiresIn = JWT_EXPIRES_IN ?? "1d";

/**
 * Creates a JWT when logging in.
 * @param payload are the claims which should be stored in the JWT.
 * Expires after time set in .env, or fallback: "1 day".
 * @author Rowen Zaal.
 */
export function createJWT(payload: JWTPayload): string {
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: expiresIn,
    });
}
