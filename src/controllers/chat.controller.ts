import { NextFunction, Request, Response } from "express";
import { OpenAIService } from "../services/openai.service";
import { BadRequestError } from "../errors/AppError";

export class ChatController {
    private openAIService: OpenAIService;

    constructor() {
        this.openAIService = new OpenAIService();
    }

    /**
     * Handles the chat request from the user.
     * Expected body: { "question": "string" }
     */
    public chat = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { question, history } = req.body;

            if (!question || typeof question !== 'string') {
                throw new BadRequestError("Question is required and must be a string.");
            }

            const answer = await this.openAIService.askQuestion(question.trim(), history || []);

            res.status(200).json({ answer });
        } catch (error) {
            next(error);
        }
    };
}
