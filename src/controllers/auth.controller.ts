import { Request, Response, NextFunction } from "express";
import { loginEmployee } from "../services/auth.service";

/**
 * @author Joris Mioulet
 * @param req request data
 * @param res response
 * @param next Function express uses to move from one middleware handler to the next, here it passes the error to the errorhandler
 * @returns 
 */
export async function loginAdminHandler(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    //get email and password from the request body
    const { email, password } = req.body;
    //make sure we have both values
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    //make a rewuest to the auth service
    const result = await loginEmployee({ email, password });
    res.json(result);
  } catch (err) {
    next(err);
  }
}
