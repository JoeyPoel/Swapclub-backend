/**
 * @author Joris Mioulet
 * service layer for the admin management endpoints
 */
import { UserRepository } from "../repositories/user.repository";
import bcrypt from 'bcryptjs'
import { UserCreateRequest, UserUpdateRequest } from "../repositories/interfaces/user.repository.interface";
export class UserService{
    constructor(private userRepository: UserRepository)
    {}

    public async getAll(){
        return await this.userRepository.findall();
    }
    public async postUser(user: UserCreateRequest){
        const {password, userName, email, permissionLevel} = user;
        const passwordHash =  await bcrypt.hash(password, 10);
        const userInput = {email, userName, permissionLevel, passwordHash}

        return await this.userRepository.createUser(userInput);
    }
    public async getUser(id: string){
        return await this.userRepository.getUser(id);
    }
    public async deleteUser(id: string){
        await this.userRepository.deleteUser(id);
    }
    public async putUser(user: UserUpdateRequest){
         const { userId, password, userName, email, permissionLevel, volunteerExpirationDate} = user;
        const passwordHash =  await bcrypt.hash(password, 10);
        const userInput = {email, userName, permissionLevel, passwordHash, volunteerExpirationDate, userId}
        return await this.userRepository.updateUser(userInput);
    }
}