/**
 * @author Joris Mioulet
 */

import { Request, Response, NextFunction } from "express";
import { CreateGradePayload, GradingService } from "../services/grade.service";

export class GradeController {
        public constructor(
            private gradeService: GradingService
        ) {
        }
        /**
         * This function uses the createGrade from the grade service to create a grade with a product
         * @param req 
         * @param res 
         * @param next 
         * @returns status code and json response
         */
  public async createGrade(req: Request, res: Response, next: NextFunction) {
    try {
      //if req.user is not there it means no one is signed in so 401
      if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const body = req.body as CreateGradePayload;
      //pass the id for permissionlevel check in grade service
      const result = await this.gradeService.createGrade(body, req.user.sub);
      //if no errors occured yet we can safely return the result
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  }
};
