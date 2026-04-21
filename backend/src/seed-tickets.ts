import mongoose from "mongoose";
import connectToDB from "./config/db.ts";
import Ticket from "./tickets/ticket.model.ts";

const seedTickets = async () => {
    try {
        console.log("Connecting to database...");
        await connectToDB();

        console.log("Clearing existing tickets database...");
        await Ticket.deleteMany({});

        console.log("Seeding 10 fresh tickets...");
        const tickets = Array.from({ length: 10 }).map((_, i) => ({
            title: `Ticket ${i + 1}`,
            price: Math.floor(Math.random() * 200) + 50, // Price between 50 and 250
            userId: "seed-user-id",
            isBooked: false
        }));

        await Ticket.insertMany(tickets);
        console.log("✅ Successfully seeded 10 fresh tickets!");

    } catch (err) {
        console.error("❌ Seeding failed:", err);
    } finally {
        await mongoose.disconnect();
        process.exit(0);
    }
};

seedTickets();
