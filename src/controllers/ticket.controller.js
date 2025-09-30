import { ticketService } from "../services/ticket-service.js";
import TicketDTO from "../dtos/ticket.dto.js";

export class TicketController {
  createTicket = async (req, res, next) => {
    try {
      const data = req.body;
      const ticket = await ticketService.createTicket(data);
      const ticketDto = new TicketDTO(ticket);
      res.status(201).json(ticketDto);
    } catch (error) {
      next(error);
    }
  };

  getAll = async (req, res, next) => {
    try {
      const tickets = await ticketService.getAllTickets();
      const ticketsDto = tickets.map(ticket => new TicketDTO(ticket));
      res.status(200).json(ticketsDto);
    } catch (error) {
      next(error);
    }
  };

  getById = async (req, res, next) => {
    try {
      const { id } = req.params;
      const ticket = await ticketService.getTicketById(id);
      if (!ticket) return res.status(404).json({ message: "Ticket not found" });
      const ticketDto = new TicketDTO(ticket);
      res.status(200).json(ticketDto);
    } catch (error) {
      next(error);
    }
  };

  updateTicket = async (req, res, next) => {
    try {
      const { id } = req.params;
      const data = req.body;
      const updated = await ticketService.updateTicket(id, data);
      const ticketDto = new TicketDTO(updated);
      res.status(200).json(ticketDto);
    } catch (error) {
      next(error);
    }
  };

  deleteTicket = async (req, res, next) => {
    try {
      const { id } = req.params;
      await ticketService.deleteTicket(id);
      res.status(204).json({ message: "Ticket eliminado" });
    } catch (error) {
      next(error);
    }
  };
}

export const ticketController = new TicketController();
