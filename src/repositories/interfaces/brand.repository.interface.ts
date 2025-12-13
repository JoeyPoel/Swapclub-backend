import { Brand, Category } from "@prisma/client";

export interface IBrandRepository {
    /**
     * Retrieves all brands, optionally filtered by category.
     * @param category - The category to filter by (optional).
     * @returns A promise that resolves to an array of Brand objects.
     */
    findAll(category?: Category): Promise<Brand[]>;
}
