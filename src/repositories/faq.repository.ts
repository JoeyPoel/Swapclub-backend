import { FAQ } from "@prisma/client";
import { FAQRepositoryInterface } from "./interfaces/faq.repository.interface";
import prisma from "../config/prisma";

export class FAQRepository implements FAQRepositoryInterface {
    public async findAll(): Promise<FAQ[]> {
        return await prisma.fAQ.findMany();
    }

    public async findById(id: string): Promise<FAQ | null> {
        return await prisma.fAQ.findUnique({
            where: { id },
        });
    }

    public async findByQuestion(question: string): Promise<FAQ[]> {
        return await prisma.fAQ.findMany({
            where: {
                question: {
                    contains: question,
                    mode: 'insensitive',
                },
            },
        });
    }
}
