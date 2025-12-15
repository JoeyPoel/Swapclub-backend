import { SubCategory, Category } from "@prisma/client";

export interface ISubCategoryRepository {
    /**
     * Retrieves all subcategories, optionally filtered by category.
     * @param category - The category to filter by (optional).
     * @returns A promise that resolves to an array of SubCategory objects.
     */
    findAll(category?: Category): Promise<SubCategory[]>;
}
