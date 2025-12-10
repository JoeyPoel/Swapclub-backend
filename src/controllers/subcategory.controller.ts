import { Request, Response } from "express";
import { Category } from "@prisma/client";
import { SubCategoryRepository } from "../repositories/subcategory.repository";

export class SubCategoryController {
    constructor(private subCategoryRepository: SubCategoryRepository) { }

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
