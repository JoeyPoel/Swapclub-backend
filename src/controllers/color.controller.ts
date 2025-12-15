import { Request, Response } from "express";
import { IColorRepository } from "../repositories/interfaces/color.repository.interface";

export class ColorController {
    constructor(private colorRepository: IColorRepository) { }

    /**
     * Retrieves all colors.
     * @param req - The express request object.
     * @param res - The express response object.
     */
    public getColors = async (req: Request, res: Response): Promise<void> => {
        try {
            const colors = await this.colorRepository.findAll();
            res.status(200).send(colors);
        } catch (error) {
            res.status(500).send({ message: "Failed to retrieve colors" });
        }
    }
}
