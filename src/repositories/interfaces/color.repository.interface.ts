import { Color } from "@prisma/client";

export interface IColorRepository {
    /**
     * Retrieves all colors.
     * @returns A promise that resolves to an array of Color objects.
     */
    findAll(): Promise<Color[]>;
}
