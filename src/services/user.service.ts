import prisma from "../config/prisma";
import { User } from "@prisma/client";
import { UserRepository } from "../repositories/user.repository";
import { InternalServerError } from "../errors/AppError";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

import nodemailer from "nodemailer";


const userRepository = new UserRepository();

export interface UserLookupByWalletInput {
  walletNumber: string;
}

/**
 * @author Lars Visser
 * @function getUsers
 * @param input string to search users by
 * @param startingPoint number to start the search from
 * @param count boolean to indicate if only the count is needed
 * @returns list of users or count of users
 * @function deleteUser
 * @param userId string id of the user to delete
 */
export class UserService {
  constructor(private userRepository: UserRepository) {}
  private filter(input: string) {
    const filters: any[] = [];
    filters.push({ userId: input });
    filters.push({ userName: { contains: input, mode: "insensitive" } });
    filters.push({ email: { contains: input, mode: "insensitive" } });
    return filters;
  }

  public async getVolunteers(input: string = "", start: number = 0): Promise<User[]> {
    return this.userRepository.getVolunteers(this.filter(input), start);
  }
  // public async getUserCount(input: string = "", type?: number): Promise<number> {
  //   return this.userRepository.getUserCount(this.filter(input), type);
  // }
  public async addUser(){}
  public async editUser(){}
  public async deleteVolunteer(userId: string) {
    return this.userRepository.deleteVolunteer(userId);
  }
}

async function sendWelcomeEmail(
  email: string,
  userName: string,
  password: string
) {
  try {
    const changePasswordLink = "https://swapclub.com/change-password";

    const transporter = nodemailer.createTransport({
      service: email.split("@")[1],
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
    const info = await transporter.sendMail({
      from: `"Swapclub Noreply" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `Welcome to Swapclub ${userName}`,
      text: `Your account has been created. Your temporary password is: ${password}\n
        Please change your password after logging in or following this link: ${changePasswordLink}.`,
      html: `<b>Your account has been created. Your temporary password is: ${password}</b>
        <p>Please change your password after logging in or following this link: 
        <a href="${changePasswordLink}">${changePasswordLink}</a></p>`,
    });

    console.log("Message sent:", info.messageId);
  } catch (error) {
    console.error("Error sending welcome email:", (error as Error).message);
  }
}
