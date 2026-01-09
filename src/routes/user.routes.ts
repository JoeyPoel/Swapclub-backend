/**
 * @author Joris Mioulet
 * routing for the admin management endpoints
 */
import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import { authMiddleware } from "../middlewares/auth";
import { requireActor } from "../middlewares/requireActor";
import { Actor } from "../types/actor";
import { requirePermissionLevel } from "../middlewares/requirePermissionLevel";
import { Permission } from "../types/permission";

export class UserRoutes {
  public router: Router = Router();

  public constructor(private userController: UserController) {
    this.setRoutes();
  }
  private setRoutes(): void {
    this.router.get(
      "/",
      authMiddleware,
      requireActor(Actor.USER),
      requirePermissionLevel(Permission.OWNER),
      this.userController.getAll.bind(this.userController)
    );
    
    this.router.get(
      "/:id",
      authMiddleware,
      requireActor(Actor.USER),
      requirePermissionLevel(Permission.OWNER),
      this.userController.getUser.bind(this.userController)
    );

    this.router.post(
      "/",
      authMiddleware,
      requireActor(Actor.USER),
      requirePermissionLevel(Permission.OWNER),
      this.userController.postUser.bind(this.userController)
    );
    this.router.delete(
      "/:id",
      authMiddleware,
      requireActor(Actor.USER),
      requirePermissionLevel(Permission.OWNER),
      this.userController.deleteUser.bind(this.userController)
    );
    this.router.put(
      "/",
      authMiddleware,
      requireActor(Actor.USER),
      requirePermissionLevel(Permission.OWNER),
      this.userController.putUser.bind(this.userController)
    );
  }
}
