
/**
 * @author Juup Straathof
 */
export interface IVolunteerRepository {
    create(name: string, email: string, passwordHash: string, expirationDate: Date): Promise<void>;
    deleteVolunteer(volunteerId: string): Promise<void>;
    updateExpirationDate(volunteerId: string, newExpirationDate: Date): Promise<void>;
    getAllVolunteers(): Promise<any[]>;
}