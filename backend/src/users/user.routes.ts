import { Router } from "express";
import { userController } from "./user.controller.ts";

const router = Router();

router.post("/signup", userController.signup);
router.post("/signin", userController.signin);

export { router as userRouter };
