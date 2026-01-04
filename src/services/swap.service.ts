import {Swap} from "@prisma/client";
import { UUID } from "crypto";
import { SwapRepositoryInterface } from "../repositories/interfaces/swap.repository.interface";

export class SwapService {
    private swapRepository: SwapRepositoryInterface;

    constructor(swapRepository: SwapRepositoryInterface) {
        this.swapRepository = swapRepository;
    }

    public async getSwapHistoryOfCustomer(customerId: string): Promise<Swap[]> {
        return await this.swapRepository.getSwapHistoryOfCustomer(customerId);
    }
}



