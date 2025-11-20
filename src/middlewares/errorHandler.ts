import { Request, Response, NextFunction } from "express";

export interface AppError extends Error {
  status?: number;
}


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

  const status = err.status ?? 500;
  const message = err.message || "Internal server error";

  res.status(status).json({
    error: message,
  });
}
