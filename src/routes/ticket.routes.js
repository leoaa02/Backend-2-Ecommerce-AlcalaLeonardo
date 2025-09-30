import { Router } from "express";
import { ticketController } from "../controllers/ticket.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import { authorizeRole } from "../middlewares/roles.middleware.js";

const ticketRouter = Router();

// CRUD → solo usuarios autenticados
ticketRouter.post("/", isAuthenticated, ticketController.createTicket);
ticketRouter.get("/", isAuthenticated, ticketController.getAll);
ticketRouter.get("/:id", isAuthenticated, ticketController.getById);
ticketRouter.put("/:id", isAuthenticated, ticketController.updateTicket);
ticketRouter.delete("/:id", isAuthenticated, authorizeRole("admin"), ticketController.deleteTicket);

export default ticketRouter;
