import bcrypt from "bcryptjs";
import { VolunteerRepository } from "../repositories/volunteer.repository";

export class VolunteerService {

    //repo maken
    private volunteerRepository: VolunteerRepository;

    constructor(volunteerRepository: VolunteerRepository) {
        this.volunteerRepository = volunteerRepository;
    }

    public async createVolunteer(name: string, email: string, password: string, expirationDate: Date): Promise<void> {

        const passwordHash = bcrypt.hashSync(password);
        return this.volunteerRepository.create(name, email, passwordHash, expirationDate);
    }

    public async deleteVolunteer(volunteerId: string): Promise<void> {
        
        return this.volunteerRepository.deleteVolunteer(volunteerId);
    }

    public async updateExpirationDate(volunteerId: string, newExpirationDate: Date): Promise<void> {
        return this.volunteerRepository.updateExpirationDate(volunteerId, newExpirationDate);
    }

    public async getAllVolunteers(): Promise<any[]> {
        return this.volunteerRepository.getAllVolunteers();
    }
}
