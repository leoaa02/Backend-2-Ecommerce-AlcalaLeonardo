import { ticketRepository } from "../repositories/ticket.repository.js";

class TicketService {
  async createTicket(data) {
    return await ticketRepository.createTicket(data);
  }

  async getAllTickets() {
    return await ticketRepository.getAllTickets();
  }

  async getTicketById(id) {
    return await ticketRepository.getTicketById(id);
  }

  async updateTicket(id, data) {
    return await ticketRepository.updateTicket(id, data);
  }

  async deleteTicket(id) {
    return await ticketRepository.deleteTicket(id);
  }
}

export const ticketService = new TicketService();
