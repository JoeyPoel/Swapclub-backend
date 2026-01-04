import { Swap } from "@prisma/client";
export interface SwapRepositoryInterface {
    getSwapHistoryOfCustomer(customerId: string): Promise<Swap[]>;
}
