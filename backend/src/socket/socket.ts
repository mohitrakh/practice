import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import { config } from "../config/env.ts";

let io: Server;

export const setupSocket = (socketInstance: Server) => {
    io = socketInstance;

    // Handshake Middleware
    io.use((socket, next) => {
        const token = socket.handshake.auth.token;

        if (!token) return next(new Error("Auth error"));

        try {
            const decoded = jwt.verify(token, config.jwtSecret) as { id: string };
            socket.data.userId = decoded.id;
            next();
        } catch (err) {
            next(new Error("Auth error"));
        }
    });

    io.on("connection", (socket) => {
        const userId = socket.data.userId;

        // AUTO-JOIN ROOM: Every user joins a room named after their ID
        socket.join(userId);

        console.log(`✅ Socket connected & room joined: ${userId}`);

        socket.on("disconnect", () => {
            console.log(`❌ Socket disconnected: ${userId}`);
        });
    });
};

// HELPER: Use this in controllers to push events
export const getIO = () => {
    if (!io) throw new Error("Socket.io not initialized!");
    return io;
};
