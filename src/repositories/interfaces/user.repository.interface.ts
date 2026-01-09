/**
 * @author Joris Mioulet
 * interface for the admin manegement repository
 */
import { Prisma, User } from "@prisma/client";

export type UserCreateRequest = {
    password: string;
    email: string;
    permissionLevel: number;
    userName: string;
}
export type UserUpdateRequest = {
    userId: string;
    password: string;
    email: string;
    permissionLevel: number;
    userName: string;
    volunteerExpirationDate: Date | null
}

export interface UserRepositoryInterface{
    findall(): Promise<User[]>;
    updateUser(user: Prisma.UserUpdateInput): Promise<User>;
    deleteUser(id: string): Promise<void>;
    getUser(id: string): Promise<User | null>;
    createUser(user: Prisma.UserCreateInput): Promise<User>;
}