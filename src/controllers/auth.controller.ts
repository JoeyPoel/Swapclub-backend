import { Request, Response, NextFunction } from "express";
import { loginEmployee } from "../services/auth.service";
import { CustomerLogin } from "../services/customer.service";
import {InternalServerError} from "../errors/AppError";
import {CustomerAuthRequest} from "../middlewares/auth";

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

export const CustomerLoginHandler = {
    login: async (req: Request, res: Response) => {
        try {
            const {email, password} = req.body;

            if (!email || !password) {
                throw new InternalServerError("Email and password are required");
            }

            const result = await CustomerLogin.login({email, password});

            return res.json({
                token: result.token,
                customer: result.customer
            });

        } catch (error: any) {
            return res.status(400).json({error: error.message})
        }
    },

    getCustomer: async (req: CustomerAuthRequest, res: Response) => {
        try {
            const customerId = (req as any).user?.id;

            if (!customerId) {
                // return res.status(401).json({ error: "Not authorized" });
                return
            }

            const customer = await CustomerLogin.getProfile(customerId);

            if (!customer) {
                return res.status(404).json({ error: "Customer not found" });
            }

            return res.json(customer);

        } catch (error: any) {
            return res.status(400).json({ error: error.message });
        }
    },
};
export async function me(req: Request, res: Response) {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    return res.json({
      id: req.user.sub,
      email: req.user.email,
      permissionLevel: req.user.permissionLevel,
    });
  }
