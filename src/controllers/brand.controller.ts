import { Request, Response } from "express";
import { IBrandRepository } from "../repositories/interfaces/brand.repository.interface";
import { Category } from "@prisma/client";

export class BrandController {
    constructor(private brandRepository: IBrandRepository) { }

    /**
     * Retrieves all brands, optionally filtered by category.
     * @param req - The express request object.
     * @param res - The express response object.
     */
    public getBrands = async (req: Request, res: Response): Promise<void> => {
        try {
            const categoryQuery = req.query.category as string | undefined;
            let category: Category | undefined = undefined;

            if (categoryQuery && Object.values(Category).includes(categoryQuery as Category)) {
                category = categoryQuery as Category;
            } else if (categoryQuery) {
                // Return 400 for invalid query param as per strict validation
                res.status(400).send({ message: "Invalid category provided" });
                return;
            }

            const brands = await this.brandRepository.findAll(category);
            res.status(200).send(brands);
        } catch (error) {
            res.status(500).send({ message: "Failed to retrieve brands" });
        }
    }
}
