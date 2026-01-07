import { PrismaClient, User } from "@prisma/client";
import { Permission } from "../types/permission";
import { IVolunteerRepository } from "./interfaces/volunteer.repository.interface";

export class VolunteerRepository implements IVolunteerRepository {
    private prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
    }

    public async create(name: string, email: string, passwordHash: string, expirationDate: Date): Promise<void> {
        await this.prisma.user.create({
            data: {
                userName: name,
                email: email,
                passwordHash: passwordHash,
                permissionLevel: Permission.VOLUNTEER,
                volunteerExpirationDate: expirationDate
            }
        });
    }

    public async deleteVolunteer(volunteerId: string): Promise<void> {
        await this.prisma.user.delete({
            where: {
                userId: volunteerId
            }
        });
    }

    public async updateExpirationDate(volunteerId: string, newExpirationDate: Date): Promise<void> {
        await this.prisma.user.update({
            where: {
                userId: volunteerId
            },
            data: {
                volunteerExpirationDate: newExpirationDate
            }
        });
    }

    public async getAllVolunteers(): Promise<any[]> {
        return await this.prisma.user.findMany({
            where: {
                permissionLevel: Permission.VOLUNTEER
            }
        });
    }
}