import Ticket from "./ticket.model.ts";

export class TicketService {
    async createTicket(data: { title: string; price: number; userId: string }) {
        const ticket = new Ticket(data);
        return await ticket.save();
    }

    async deleteTicket(id: string) {
        const ticket = await Ticket.findByIdAndDelete(id);
        return ticket;
    }

    async getAllTickets() {
        return await Ticket.find({});
    }

    async getTicketById(id: string) {
        return await Ticket.findById(id);
    }

    async bookTickedById(id: string, version: number) {
        const ticket = await Ticket.findById(id);

        if (!ticket) {
            throw new Error("Ticket not found")
        }

        if (ticket.isBooked) {
            throw new Error("Ticket is already booked")
        }

        if (ticket.version !== version) {
            throw new Error("Ticket has been modified by another user")
        }

        ticket.isBooked = true;
        ticket.bookedAt = new Date();
        ticket.version = ticket.version + 1
        await ticket.save();

        return ticket;
    }


    async cancelBooking(id: string, version: number) {
        const ticket = await Ticket.findById(id);

        if (!ticket) {
            throw new Error("Ticket not found")
        }


        if (!ticket.isBooked) {
            throw new Error("Ticket is not booked")
        }

        if (ticket.version !== version) {
            throw new Error("Ticket has been modified by another user")
        }

        ticket.isBooked = false;
        ticket.bookedAt = null;
        ticket.version = ticket.version + 1
        await ticket.save();

        return ticket;
    }

}

export const ticketService = new TicketService();
