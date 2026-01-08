import { loginEmployee } from "../auth.service";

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
import prisma from "../../config/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const mockedPrisma = prisma as unknown as {
  user: { findUnique: jest.Mock };
};

const mockedBcrypt = bcrypt as unknown as {
  compare: jest.Mock;
};

const mockedJwt = jwt as unknown as {
  sign: jest.Mock;
};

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

    const result = await loginEmployee({
      email: "admin@swapclub.local",
      password: "theSwapClub!@#",
    });
    
    expect(mockedPrisma.user.findUnique).toHaveBeenCalledWith({
      where: { email: "admin@swapclub.local" },
    });

    expect(mockedBcrypt.compare).toHaveBeenCalledWith(
      "theSwapClub!@#",
      "hashed"
    );

    expect(mockedJwt.sign).toHaveBeenCalled();

    expect(result).toEqual({
      token: "fake-jwt-token",
      employee: {
        userId: 1,
        email: "admin@swapclub.local",
        userName: "Admin",
      },
    });
  });

  it("should throw 401 if user not found", async () => {
    mockedPrisma.user.findUnique.mockResolvedValue(null);

    await expect(
      loginEmployee({ email: "unknown@example.com", password: "test" })
    ).rejects.toMatchObject({
      message: "Invalid email or password",
      status: 401,
    });
  });

  it("should throw 403 if permissionLevel > 1", async () => {
    mockedPrisma.user.findUnique.mockResolvedValue({
      ...baseUser,
      permissionLevel: 2,
    });

    await expect(
      loginEmployee({ email: baseUser.email, password: "Admin123!" })
    ).rejects.toMatchObject({
      message: "Access denied",
      status: 403,
    });
  });

  it("should throw 401 if password is incorrect", async () => {
    mockedPrisma.user.findUnique.mockResolvedValue(baseUser);
    mockedBcrypt.compare.mockResolvedValue(false);

    await expect(
      loginEmployee({ email: baseUser.email, password: "wrong" })
    ).rejects.toMatchObject({
      message: "Invalid email or password",
      status: 401,
    });
  });
});
