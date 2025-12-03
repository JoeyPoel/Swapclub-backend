import { PrismaClient } from "@prisma/client";
import { withAccelerate } from "@prisma/extension-accelerate";

const prisma: PrismaClient = new PrismaClient().$extends(withAccelerate());

export default prisma;
