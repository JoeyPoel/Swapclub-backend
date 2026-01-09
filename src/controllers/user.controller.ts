/**
 * @author Joris Mioulet
 * conroller for the admin manegement endpoints
 */
import { NextFunction, Request, Response } from "express";
import { UserService } from "../services/user.service";
import { User } from "@prisma/client";
import { UserCreateRequest, UserUpdateRequest } from "../repositories/interfaces/user.repository.interface";

export class UserController{
    public constructor( private userService: UserService){}

    public async getAll(req: Request, res: Response, next: NextFunction){
        try {
            const users: User[] = await this.userService.getAll();

            if(users.length == 0){
                res.status(404).json({message: "no users found"})
            }
            return res.status(200).json(users)
        } catch (err) {
            next(err)
        }
    }
    public async getUser(req: Request, res: Response, next: NextFunction){
        try {
            const id = req.params.id;
            if(!id){
                res.status(404).json({message: "missing id in request"})
                return;
            }
            const user: User | null = await this.userService.getUser(id);

            if(!user){
                res.status(404).json({message: "no user found"})
                return;
            }

            return res.status(200).json(user)
        } catch (err) {
            next(err)
        }
    }
    public async postUser(req: Request, res: Response, next: NextFunction){
        try {
            const userFromBody: UserCreateRequest = req.body.user;
            if(!userFromBody){
                res.status(400).json({message: "wrong request body"})
                return;
            }
            const user = await this.userService.postUser(userFromBody);
            if(!user){
                res.status(500).json({message: "Something went wrong"})
                return;
            }
            return res.status(200).json(user)
        } catch (err) {
            next(err)
        }
    }
    public async putUser(req: Request, res: Response, next: NextFunction){
        try {
            const userFromBody: UserUpdateRequest = req.body.user;
            if(!userFromBody){
                res.status(400).json({message: "wrong request body"})
                return;
            }
            const user = await this.userService.putUser(userFromBody);
            if(!user){
                res.status(404).json({message: "no user found"})
                return;
            }
            return res.status(200).json(user)
        } catch (err) {
            next(err)
        }
    }
    public async deleteUser(req: Request, res: Response, next: NextFunction){
        try {
            const id = req.params.id;
            
            await this.userService.deleteUser(id);
            res.status(200).json({message: "user succesfully deleted"})
        } catch (err) {
            next(err);
        }
    }
}