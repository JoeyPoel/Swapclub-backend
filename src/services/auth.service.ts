import prisma from "../config/prisma";
import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env";

export interface LoginInput {
  email: string;
  password: string;
}

export async function loginUser(input: LoginInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  if (!user) {
    const error = new Error("Invalid email or password");
    (error as any).status = 401;
    throw error;
  }

  if (user.permissionLevel > 1) {
    const error = new Error("Access denied");
    (error as any).status = 403;
    throw error;
  }

  const isValid = await bcrypt.compare(input.password, user.passwordHash);

  if (!isValid) {
    const error = new Error("Invalid email or password");
    (error as any).status = 401;
    throw error;
  }

  const token = jwt.sign(
    {
      sub: user.userId,
      email: user.email,
      permissionLevel: user.permissionLevel,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
  return {
    token,
    user: {
      userId: user.userId,
      email: user.email,
      userName: user.userName,
    },
  };
}