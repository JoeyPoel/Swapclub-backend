import e, { Request, Response, NextFunction } from "express";
import { UserService } from "../services/user.service";

export class UserController {
  constructor(private userService: UserService) {}
  public getVolunteersHandler = async (req: Request, res: Response) => {
    try {
      const input = req.query.input || "";
      const start = req.query.start || 0;
      const users = await this.userService.getVolunteers(
        input as string,
        Number(start),
      );
      return res.json(users);
    } catch (err) {
      console.error(err);
      res
        .status(500)
        .json({ error: "An error occurred while fetching users." });
    }
  };
//   public getUserCountHandler = async (req: Request, res: Response) => {
//     try {
//       const input = req.query.input || "";
//       const type = req.query.type || undefined;
//       const count = await this.userService.getUserCount(
//         input as string,
//         type ? Number(type) : undefined
//       );
//       res.json({ count });
//     } catch (err) {
//       console.error(err);
//       res
//         .status(500)
//         .json({ error: "An error occurred while fetching user count." });
//     }
//   };
  public addUserHandler = async () => {};
  public editUserHandler = async () => {};

  public deleteVolunteerHandler = async (req: Request, res: Response) => {
    try {
      const userId = req.body.userId as string;
      if (!userId) {
        return res.status(400).json({ error: "User ID is required" });
      }
      await this.userService.deleteVolunteer(userId);
      res.status(204).send();
    } catch (err) {
      console.error(err);
      res
        .status(500)
        .json({ error: "An error occurred while deleting the user." });
    }
  };
}
