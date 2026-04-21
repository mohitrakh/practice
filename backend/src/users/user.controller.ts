import { type Request, type Response, type NextFunction } from "express";
import { userService } from "./user.service.ts";

export class UserController {
    async signup(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;
            const user = await userService.signup({ email, password });
            
            const token = userService.generateToken(user._id.toString());
            
            res.status(201).send({
                user: { id: user._id, email: user.email },
                token
            });
        } catch (err) {
            next(err);
        }
    }

    async signin(req: Request, res: Response, next: NextFunction) {
        try {
            const { email, password } = req.body;
            const user = await userService.signin({ email, password });
            
            const token = userService.generateToken(user._id.toString());
            
            res.status(200).send({
                user: { id: user._id, email: user.email },
                token
            });
        } catch (err) {
            next(err);
        }
    }
}

export const userController = new UserController();
