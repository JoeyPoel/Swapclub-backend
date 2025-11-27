import prisma from "../config/prisma";
import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/env";

export interface LoginInput {
  email: string;
  password: string;
}
/**
 * @author Joris Mioulet
 * @param input the input from the form
 * @returns the jwt token and employee data
 */

export async function loginEmployee(input: LoginInput) {
  //make a call to postgress db to find the unique employee
  const employee = await prisma.employee.findUnique({
    where: { email: input.email },
  });
  //if no employee is found give wrong credentials error
  if (!employee) {
    const error = new Error("Invalid email or password");
    (error as any).status = 401;
    throw error;
  }
  //acces level one is admin so anything above that is unauthorized
  if (employee.permissionLevel > 1) {
    const error = new Error("Access denied");
    (error as any).status = 403;
    throw error;
  }
  //use bcrypt to check against passwordhash
  const isValid = await bcrypt.compare(input.password + employee.salt, employee.passwordHash);

  if (!isValid) {
    const error = new Error("Invalid email or password");
    (error as any).status = 401;
    throw error;
  }
  //sign employee data to the jwt token
  const token = jwt.sign(
    {
      sub: employee.employeeId,
      email: employee.email,
      permissionLevel: employee.permissionLevel,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
  return {
    token,
    employee: {
      employeeId: employee.employeeId,
      email: employee.email,
      employeeName: employee.employeeName,
    },
  };
}