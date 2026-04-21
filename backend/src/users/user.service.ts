import User from "./user.model.ts";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { config } from "../config/env.ts";

export class UserService {
    async signup(data: { email: string; password: string }) {
        const existingUser = await User.findOne({ email: data.email });
        if (existingUser) {
            throw new Error("Email already in use");
        }

        const hashedPassword = await bcrypt.hash(data.password, 10);
        const user = await User.create({
            email: data.email,
            password: hashedPassword
        });

        return user;
    }

    async signin(data: { email: string; password: string }) {
        const user = await User.findOne({ email: data.email }) as any;
        if (!user) {
            throw new Error("Invalid credentials");
        }

        const isMatch = await bcrypt.compare(data.password, user.password);
        if (!isMatch) {
            throw new Error("Invalid credentials");
        }

        return user;
    }

    generateToken(userId: string) {
        return jwt.sign({ id: userId }, config.jwtSecret, {
            expiresIn: "7d"
        });
    }
}

export const userService = new UserService();
