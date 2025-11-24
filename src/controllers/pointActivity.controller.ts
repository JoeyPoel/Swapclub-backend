import { Request, Response, NextFunction } from "express";

export async function pointActivityController(req: Request, res: Response, next: NextFunction) {
    try {
        const { wallet } = req.body;
        if(!wallet)
        {
            return res.status(400).json({error: "The wallet is required"});
        }

        return res.status(200).json({message: "Endpoint is working."})
    } catch(err) {
        next(err);
    }
}