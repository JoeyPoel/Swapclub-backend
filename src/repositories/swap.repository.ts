import { SwapRepositoryInterface } from "./interfaces/swap.repository.interface";
import prisma from "../config/prisma";
import { InternalServerError } from "../errors/AppError";
import { Swap } from "@prisma/client";
export class SwapRepository implements SwapRepositoryInterface {
    /**
     * Retrieves the swap history of a customer from the prisma database.
     * @throws InternalServerError if the retrieval fails.
     * @returns a Promise with an array of swaps.
     * @param customerId - The ID of the customer whose swap history is to be retrieved.
     */
    public async getSwapHistoryOfCustomer(customerId: string): Promise<Swap[]> {
        try {
            const swaps = await prisma.swap.findMany({
                where: { buyerId: customerId }, 
            });
            return swaps;
        } catch (error) {
            throw new InternalServerError("Failed to retrieve swap history.");
        }   
    }
}


