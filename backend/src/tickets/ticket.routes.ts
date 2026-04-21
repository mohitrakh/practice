import { Router } from "express";
import { ticketController } from "./ticket.controller.ts";

const router = Router();

router.post("/", ticketController.create);
router.get("/", ticketController.getAll);
router.delete("/:id", ticketController.delete);
router.patch("/:id/book", ticketController.book);
router.patch("/:id/cancel", ticketController.cancel);

export { router as ticketRouter };
