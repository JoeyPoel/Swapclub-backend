import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors/AppError";

//@author Joris Mioulet
// @param err The error past to the handler
// @req request data
// @res Response
// @next function used by express

export function errorHandler(
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) {
  console.error(err);

  if (err instanceof AppError) {
      return res.status(err.status).json({
          error: err.message,
      });
  }

  return res.status(500).json({
    error: "Internal server error",
  });
}