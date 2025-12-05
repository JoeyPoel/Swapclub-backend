import { Event } from "@prisma/client";

/**
 * Interface defining the contract for event related service operations
 * @author Abdullah Dasar
 */
export interface EventServiceInterface {
    getAllEvents(): Promise<Event[]>;
}
