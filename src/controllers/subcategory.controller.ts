import { Request, Response } from "express";
import { ISubCategoryRepository } from "../repositories/interfaces/subcategory.repository.interface";
import { Category } from "@prisma/client";

export class SubCategoryController {
    constructor(private subCategoryRepository: ISubCategoryRepository) { }

    /**
     * Retrieves all subcategories, optionally filtered by category.
     * @param req - The express request object.
     * @param res - The express response object.
     */
    public getSubCategories = async (req: Request, res: Response): Promise<void> => {
        try {
            const categoryQuery = req.query.category as string | undefined;
            let category: Category | undefined = undefined;

            if (categoryQuery && Object.values(Category).includes(categoryQuery as Category)) {
                category = categoryQuery as Category;
            } else if (categoryQuery) {
                // If a category was provided but it's invalid, we might want to return an error or just return all (or empty).
                // Based on requirements "if undefined return all", implying only valid categories filter.
                // However, usually invalid filter means empty result or bad request.
                // Let's treat invalid category string as "no match" strictly if we wanted, but Prisma enum query will fail if we pass invalid string.
                // So we must validate. If invalid, strictly speaking it's not a valid Category.
                // Let's decided to return 400 for invalid valid category if present but not matching enum?
                // Or just ignore it? The prompt says "input is category or undefined".
                // Let's enforce validation.
                res.status(400).send({ message: "Invalid category provided" });
                return;
            }

            const subCategories = await this.subCategoryRepository.findAll(category);
            res.status(200).send(subCategories);
        } catch (error) {
            res.status(500).send({ message: "Failed to retrieve subcategories" });
        }
    }
}
