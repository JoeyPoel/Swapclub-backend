import bcrypt from "bcryptjs";

export class VolunteerService {

    //repo maken
    private volunteerRepository: VolunteerService;

    constructor(volunteerRepository: VolunteerService) {
        this.volunteerRepository = volunteerRepository;
    }

    public async createVolunteer(name: string, email: string, password: string, expirationDate: Date): Promise<void> {

        const passwordHash = bcrypt.hashSync(password);
        return this.volunteerRepository.createVolunteer(name, email, passwordHash, expirationDate);
    }

    public async deleteVolunteer(volunteerId: string): Promise<void> {
        
        return this.volunteerRepository.deleteVolunteer(volunteerId);
    }

    public async updateExpirationDate(volunteerId: string, newExpirationDate: Date): Promise<void> {
        return this.volunteerRepository.updateExpirationDate(volunteerId, newExpirationDate);
    }
}
