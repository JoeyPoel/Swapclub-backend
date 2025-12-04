import { Event } from "@prisma/client";

export interface EventRepositoryInterface {
    getAllEvents(): Promise<Event[]>;
}
