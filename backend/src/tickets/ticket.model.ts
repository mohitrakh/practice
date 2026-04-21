import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema({
    title: { type: String, required: true },
    price: { type: Number, required: true },
    userId: { type: String, required: true },
    isBooked: { type: Boolean, default: false },
    version: { type: Number, default: 0 },
    bookedAt: { type: Date, default: null }
}, { timestamps: true })

const Ticket = mongoose.model("Ticket", ticketSchema)

export default Ticket