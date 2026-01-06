import prisma from "../config/prisma";
import bcrypt from "bcryptjs";
import { createJWT } from "../middlewares/jwt";
import { Actor } from "../types/actor";
import { Permission, PermissionLevel } from "../types/permission";
import e from "express";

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
  const employee = await prisma.user.findUnique({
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

  //this indicates a volunteer
  if(employee.permissionLevel == Permission.VOLUNTEER)
  {
    if(employee.volunteerExpirationDate != null)
    {
      if(employee.volunteerExpirationDate > new Date())
      {
        //volunteer access is still valid
        
      }
      else
      {
        const error = new Error("Volunteer access expired");
        (error as any).status = 403;
        throw error;
      }
    }
    else
    {
      const error = new Error("Volunteer access expired");
        (error as any).status = 403;
        throw error;
    }
  }
  //use bcrypt to check against passwordhash
  const isValid = await bcrypt.compare(input.password, employee.passwordHash);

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
    employee: {
      userId: employee.userId,
      email: employee.email,
      userName: employee.userName,
    },
  };
}
