"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const auth_service_1 = require("../auth.service");
// mock prisma
jest.mock("../../config/prisma", () => {
    return {
        __esModule: true,
        default: {
            user: {
                findUnique: jest.fn(),
            },
        },
    };
});
// mock bycrypt
jest.mock("bcryptjs", () => ({
    compare: jest.fn(),
}));
// mock jwt
jest.mock("jsonwebtoken", () => ({
    sign: jest.fn(() => "fake-jwt-token"),
}));
// typed helpers
const prisma_1 = __importDefault(require("../../config/prisma"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const mockedPrisma = prisma_1.default;
const mockedBcrypt = bcryptjs_1.default;
const mockedJwt = jsonwebtoken_1.default;
describe("loginUser", () => {
    const baseUser = {
        userId: 1,
        email: "admin@swapclub.local",
        userName: "Admin",
        passwordHash: "hashed",
        permissionLevel: 1,
    };
    beforeEach(() => {
        jest.clearAllMocks();
    });
    it("should login successfully and return token + user", async () => {
        // prisma finds a user
        mockedPrisma.user.findUnique.mockResolvedValue(baseUser);
        // password correct
        mockedBcrypt.compare.mockResolvedValue(true);
        const result = await (0, auth_service_1.loginUser)({
            email: "admin@swapclub.local",
            password: "theSwapClub!@#",
        });
        expect(mockedPrisma.user.findUnique).toHaveBeenCalledWith({
            where: { email: "admin@swapclub.local" },
        });
        expect(mockedBcrypt.compare).toHaveBeenCalledWith("theSwapClub!@#", "hashed");
        expect(mockedJwt.sign).toHaveBeenCalled();
        expect(result).toEqual({
            token: "fake-jwt-token",
            user: {
                userId: 1,
                email: "admin@swapclub.local",
                userName: "Admin",
            },
        });
    });
    it("should throw 401 if user not found", async () => {
        mockedPrisma.user.findUnique.mockResolvedValue(null);
        await expect((0, auth_service_1.loginUser)({ email: "unknown@example.com", password: "test" })).rejects.toMatchObject({
            message: "Invalid email or password",
            status: 401,
        });
    });
    it("should throw 403 if permissionLevel > 1", async () => {
        mockedPrisma.user.findUnique.mockResolvedValue({
            ...baseUser,
            permissionLevel: 2,
        });
        await expect((0, auth_service_1.loginUser)({ email: baseUser.email, password: "Admin123!" })).rejects.toMatchObject({
            message: "Access denied",
            status: 403,
        });
    });
    it("should throw 401 if password is incorrect", async () => {
        mockedPrisma.user.findUnique.mockResolvedValue(baseUser);
        mockedBcrypt.compare.mockResolvedValue(false);
        await expect((0, auth_service_1.loginUser)({ email: baseUser.email, password: "wrong" })).rejects.toMatchObject({
            message: "Invalid email or password",
            status: 401,
        });
    });
});
