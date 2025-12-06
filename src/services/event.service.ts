import { Event } from "@prisma/client";
import { EventRepositoryInterface } from "../repositories/interfaces/event.repository.interface";
import { EventServiceInterface } from "./interfaces/event.service.interface";

/**
 * Service handling business logic for event operations.
 * @author Abdullah Dasar
 */
export class EventService implements EventServiceInterface {
    constructor(private eventRepository: EventRepositoryInterface) {}

    public async getAllEvents(): Promise<Event[]> {
        return await this.eventRepository.getAllEvents();
    }
}
