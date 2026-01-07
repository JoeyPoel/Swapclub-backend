import { VolunteerService } from "../services/volunteer.service";
import { NextFunction, Request, Response } from "express";

export class VolunteerController {
    constructor(
        private volunteerService: VolunteerService
    ) {}

    public async createVolunteer(req: Request, res: Response): Promise<void> {
        const { name, email, passwordHash, expirationDate } = req.body;

        try {
            await this.volunteerService.createVolunteer(name, email, passwordHash, expirationDate);
            res.status(201).send("Volunteer created successfully");
        } catch (error) {
            res.status(500).send("Error creating volunteer");
        }
    }

    public async deleteVolunteer(req: Request, res: Response): Promise<void> {
        const { volunteerId } = req.params;

        try {
            await this.volunteerService.deleteVolunteer(volunteerId);
            res.status(204).send();
        } catch (error) {
            res.status(500).send("Error deleting volunteer");
        }
    
    }

    public async updateExpirationDate(req: Request, res: Response): Promise<void> {
        const { volunteerId } = req.params;
        const { newExpirationDate } = req.body;

        try {
            await this.volunteerService.updateExpirationDate(volunteerId, newExpirationDate);
            res.status(204).send();
        } catch (error) {
            res.status(500).send("Error updating expiration date");
        }
    }

    public async getAllVolunteers(req: Request, res: Response, next: NextFunction): Promise<void> {
        try {
            const volunteers = await this.volunteerService.getAllVolunteers();
            res.status(200).json(volunteers);
        } catch (error) {
            next(error);
        }
    }
}