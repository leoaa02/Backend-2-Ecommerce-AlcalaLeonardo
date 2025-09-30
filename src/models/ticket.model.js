import mongoose from "mongoose";

const ticketCollection = "tickets";

const ticketSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true },
    amount: { type: Number, required: true },
    purchase_datetime: { type: Date, default: Date.now },
    purchaser: { type: String, required: true } // email del comprador
});

export const ticketModel = mongoose.model(ticketCollection, ticketSchema);
