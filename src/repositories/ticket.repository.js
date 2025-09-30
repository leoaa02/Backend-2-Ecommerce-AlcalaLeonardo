import TicketDAO from "../daos/ticket.dao.js";

class TicketRepository {
  constructor(dao) {
    this.dao = dao;
  }

  async createTicket(data) {
    return await this.dao.createTicket(data);
  }

  async getAllTickets() {
    return await this.dao.getAllTickets();
  }

  async getTicketById(id) {
    return await this.dao.getTicketById(id);
  }

  async updateTicket(id, data) {
    return await this.dao.updateTicket(id, data);
  }

  async deleteTicket(id) {
    return await this.dao.deleteTicket(id);
  }
}

export const ticketRepository = new TicketRepository(new TicketDAO());
