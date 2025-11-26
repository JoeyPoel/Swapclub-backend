"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = loginUser;
const prisma_1 = __importDefault(require("../config/prisma"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const env_1 = require("../config/env");
/**
 * @author Joris Mioulet
 * @param input the input from the form
 * @returns the jwt token and user data
 */
async function loginUser(input) {
    //make a call to postgress db to find the unique user
    const user = await prisma_1.default.user.findUnique({
        where: { email: input.email },
    });
    //if no user is found give wrong credentials error
    if (!user) {
        const error = new Error("Invalid email or password");
        error.status = 401;
        throw error;
    }
    //acces level one is admin so anything above that is unauthorized
    if (user.permissionLevel > 1) {
        const error = new Error("Access denied");
        error.status = 403;
        throw error;
    }
    //use bcrypt to check against passwordhash
    const isValid = await bcryptjs_1.default.compare(input.password, user.passwordHash);
    if (!isValid) {
        const error = new Error("Invalid email or password");
        error.status = 401;
        throw error;
    }
    //sign user data to the jwt token
    const token = jsonwebtoken_1.default.sign({
        sub: user.userId,
        email: user.email,
        permissionLevel: user.permissionLevel,
    }, env_1.JWT_SECRET, { expiresIn: env_1.JWT_EXPIRES_IN });
    return {
        token,
        user: {
            userId: user.userId,
            email: user.email,
            userName: user.userName,
        },
    };
}
