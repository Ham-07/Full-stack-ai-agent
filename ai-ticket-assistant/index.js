import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import userRoutes from "./routes/user.js";
import ticketRoutes from "./routes/ticket.js";
import { onTicketCreated } from './inngest/functions/on-ticket-create.js';
import { onUserSignup } from './inngest/functions/on-signup.js';
import { serve } from "inngest/express";
import { inngest } from "./inngest/client.js";

const app = express();
dotenv.config();

app.use(express.json());
app.use(cors())

app.use("/api/auth",userRoutes);
app.use("/api/ticket",ticketRoutes);
app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions: [onUserSignup, onTicketCreated],
  })
);

const PORT = process.env.PORT || 3000;
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Error connecting to MongoDB:', err);
    });
