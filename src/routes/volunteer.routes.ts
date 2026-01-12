import { Router } from 'express';
import { VolunteerController } from '../controllers/volunteer.controller';
import { authMiddleware } from '../middlewares/auth';
import { requireActor } from '../middlewares/requireActor';
import { Actor } from '../types/actor';


export class VolunteerRoutes {
    public router: Router = Router();
    public constructor(private volunteerController: VolunteerController) {
        this.setRoutes();
    }

    private setRoutes(): void {
        this.router.post(
            '/',
            authMiddleware,
            requireActor(Actor.USER),
            this.volunteerController.createVolunteer.bind(this.volunteerController)
        );
        this.router.delete(
            '/:volunteerId',
            authMiddleware,
            requireActor(Actor.USER),
            this.volunteerController.deleteVolunteer.bind(this.volunteerController)
        );
        this.router.put(
            '/:volunteerId/expirationDate',
            authMiddleware,
            requireActor(Actor.USER),
            this.volunteerController.updateExpirationDate.bind(this.volunteerController)
        );

        this.router.get(
            '/',
            authMiddleware,
            requireActor(Actor.USER),
            this.volunteerController.getAllVolunteers.bind(this.volunteerController)
        );
    }
}