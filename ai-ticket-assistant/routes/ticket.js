import { createTicket,getTickets } from "../controllers/ticket.js";
import express from "express";
import { authenticate } from "../middlewares/auth.js";

const router=express.Router();

router.post("/",authenticate,createTicket);
router.get("/",authenticate,getTickets);
router.get("/:id",authenticate,createTicket);


export default router;
