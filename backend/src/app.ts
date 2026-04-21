import express, { type Request, type Response, type NextFunction } from 'express';
import cors from 'cors';
import { ticketRouter } from "./tickets/ticket.routes.ts";
import { userRouter } from './users/user.routes.ts';

const app = express();
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

app.use("/api/auth/", userRouter)
app.use("/api/tickets", ticketRouter);


app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    res.status(400).send({
        errors: [{ message: err.message || 'Something went wrong' }]
    });
});

export default app;