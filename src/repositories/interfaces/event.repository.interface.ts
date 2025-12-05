import { Event } from "@prisma/client";

/**
 * Interface defining database operations for event entities.
 * @author Abdullah Dasar
 */
export interface EventRepositoryInterface {
    getAllEvents(): Promise<Event[]>;
}
