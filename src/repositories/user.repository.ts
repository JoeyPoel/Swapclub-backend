import { User } from "@prisma/client";
import prisma from "../config/prisma";
import { InternalServerError } from "../errors/AppError";

export class UserRepository{
  getVolunteers(filters: any[], start: number = 0): Promise<User[]> { 
    try {
      const users = prisma.user.findMany({
        where: { OR: filters, AND: { permissionLevel: 2 } },
        skip: start,
        take: 5,
      });
      return users;
    } catch (error) {
      throw new InternalServerError("Failed to retrieve users!");
    }
  }
  getUserCount(filters: any[], type?: number): Promise<number> {
    try {
      return prisma.user.count({ where: { OR: filters, AND: type ? { permissionLevel: type } : {} } });
    } catch (error) {
      throw new InternalServerError("Failed to retrieve user count!");
    }
  }
  addUser() {}
  editUser() {}
  deleteVolunteer(userId: string) {
    try {
      return prisma.user.delete({
        where: { userId, AND: { permissionLevel: 2 } },
      });
    } catch (error) {
      throw new InternalServerError("Failed to delete user!");
    }
  }
}
