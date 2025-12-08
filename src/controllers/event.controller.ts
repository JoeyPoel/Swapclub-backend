import { Request, Response, NextFunction } from "express";
import { Event } from "@prisma/client";
import { EventService } from "../services/event.service";

/**
 * This controller handles incoming requests related to Events.
 * @author Abdullah Dasar
 */
export class EventController {
    constructor(private eventService: EventService) {}

    public getAll = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            // Fetch all events through the service layer
            const events: Event[] = await this.eventService.getAllEvents();

            // Return successful response
            res.status(200).json(events);
        } catch (error) {
            // Forward error to the global error handler
            next(error);
        }
    };
}