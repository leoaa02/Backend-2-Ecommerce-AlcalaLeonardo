import { ticketModel } from "../models/ticket.model.js";

export default class TicketDAO {
  async createTicket(ticketData) {
    return await ticketModel.create(ticketData);
  }

  async getAllTickets() {
    return await ticketModel.find();
  }

  async getTicketById(id) {
    return await ticketModel.findById(id);
  }

  async updateTicket(id, data) {
    return await ticketModel.findByIdAndUpdate(id, data, { new: true });
  }

  async deleteTicket(id) {
    return await ticketModel.findByIdAndDelete(id);
  }
}
