import { FAQ } from "@prisma/client";

export interface FAQRepositoryInterface {
    findAll(): Promise<FAQ[]>;
    findById(id: string): Promise<FAQ | null>;
    findByQuestion(question: string): Promise<FAQ[]>;
}
