import prisma from "../config/prisma";
import bcrypt from "bcryptjs";
import { createJWT } from "../middlewares/jwt";
import { Actor } from "../types/actor";
import { PermissionLevel } from "../types/permission";

export interface LoginInput {
  email: string;
  password: string;
}
/**
 * @author Joris Mioulet
 * @param input the input from the form
 * @returns the jwt token and user data
 */

export async function loginUser(input: LoginInput) {
  //make a call to postgress db to find the unique user
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });
  //if no user is found give wrong credentials error
  if (!user) {
    const error = new Error("Invalid email or password");
    (error as any).status = 401;
    throw error;
  }
  //acces level one is admin so anything above that is unauthorized
  if (user.permissionLevel > 1) {
    const error = new Error("Access denied");
    (error as any).status = 403;
    throw error;
  }
  //use bcrypt to check against passwordhash
  const isValid = await bcrypt.compare(input.password, user.passwordHash);

  if (!isValid) {
    const error = new Error("Invalid email or password");
    (error as any).status = 401;
    throw error;
  }
  //sign employee data to the jwt token
  const token: string = createJWT({
      sub: employee.userId,
      type: Actor.USER,
      email: employee.email,
      permissionLevel: employee.permissionLevel as PermissionLevel
  })
  return {
    token,
    user: {
      userId: user.userId,
      email: user.email,
      userName: user.userName,
    },
  };
}
