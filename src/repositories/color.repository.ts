import { PrismaClient, Color } from "@prisma/client";
import { IColorRepository } from "./interfaces/color.repository.interface";


export class ColorRepository implements IColorRepository {
    private prisma: PrismaClient;

    constructor() {
        this.prisma = new PrismaClient();
    }

    public async findAll(): Promise<Color[]> {
        return await this.prisma.color.findMany();
    }
}
