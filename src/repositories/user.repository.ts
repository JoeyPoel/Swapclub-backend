/**
 * @author Joris Mioulet
 * repository for the admin management endpoints
 */

import { Prisma, User } from "@prisma/client";
import { UserRepositoryInterface, } from "./interfaces/user.repository.interface";
import prisma from "../config/prisma";

export class UserRepository implements UserRepositoryInterface{
    /**
     * 
     * @returns all users from db
     */
    public async findall(): Promise<User[]> {
        return await prisma.user.findMany();
    }
    public async getUser(id: string): Promise<User | null> {
        return await prisma.user.findFirst(
            {
            where: {userId: id}
        })
    }
    public async deleteUser(id: string): Promise<void> {
        await prisma.user.delete({
            where: {userId: id}
        })
    }
    public async createUser(user: Prisma.UserCreateInput): Promise<User> {
        return await prisma.user.create({
            data: {
                ...user
            }
        })
    }
    public async updateUser(user: User): Promise<User> {
        return prisma.user.update({
            data:{
                ...user
            },
            where: {userId: user.userId}
        })
    }
}