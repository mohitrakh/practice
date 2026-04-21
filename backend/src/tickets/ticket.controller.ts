import { type Request, type Response, type NextFunction } from "express";
import { ticketService } from "./ticket.service.ts";

export class TicketController {
    async create(req: Request, res: Response, next: NextFunction) {
        try {
            const { title, price } = req.body;
            // Assuming userId will eventually come from an auth middleware
            const userId = (req as any).currentUser?.id || "temp-user-id";

            const ticket = await ticketService.createTicket({ title, price, userId });
            res.status(201).send(ticket);
        } catch (err) {
            next(err);
        }
    }

    async delete(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const ticket = await ticketService.deleteTicket(id as string);

            if (!ticket) {
                res.status(404).send({ errors: [{ message: "Ticket not found" }] });
                return;
            }

            res.status(204).send();
        } catch (err) {
            next(err);
        }
    }

    async getAll(req: Request, res: Response, next: NextFunction) {
        try {
            const tickets = await ticketService.getAllTickets();
            res.status(200).send(tickets);
        } catch (err) {
            next(err);
        }
    }

    async book(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const { version } = req.body;

            const ticket = await ticketService.bookTickedById(id as string, version as number);
            res.status(200).send(ticket);
        } catch (err) {
            next(err);
        }
    }

    async cancel(req: Request, res: Response, next: NextFunction) {
        try {
            const { id } = req.params;
            const { version } = req.body;

            const ticket = await ticketService.cancelBooking(id as string, version as number);
            res.status(200).send(ticket);
        } catch (err) {
            next(err);
        }
    }
}

export const ticketController = new TicketController();
