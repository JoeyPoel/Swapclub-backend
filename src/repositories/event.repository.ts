import { Event } from "@prisma/client";
import prisma from "../config/prisma";
import { EventRepositoryInterface } from "./interfaces/event.repository.interface";
import { InternalServerError } from "../errors/AppError";

/**
 * Repository responsible for interacting with the database for event operations.
 * @author Abdullah Dasar
 */
export class EventRepository implements EventRepositoryInterface {
    public async getAllEvents(): Promise<Event[]> {
        try {
            return await prisma.event.findMany({
                orderBy: { startTime: "asc" },
            });
        } catch (error) {
            console.error("Error fetching events:", error);
            throw new InternalServerError("Failed to retrieve events.");
        }
    }
}
