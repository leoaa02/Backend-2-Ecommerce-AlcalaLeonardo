import { Router } from "express";
import { cartController } from "../controllers/cart.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import { authorizeRole } from "../middlewares/roles.middleware.js";

const cartRouter = Router();

// Crear carrito → solo autenticados
cartRouter.post("/", isAuthenticated, cartController.createCart);

// Obtener todos los carritos → solo admin
cartRouter.get("/", isAuthenticated, authorizeRole("admin"), cartController.getAll);

// Obtener carrito por usuario → solo admin o mismo usuario
cartRouter.get("/user/:userId", isAuthenticated, cartController.getByUser);

// Obtener carrito por ID → solo admin o propietario
cartRouter.get("/:id", isAuthenticated, cartController.getById);

// Agregar producto a un carrito → solo propietario
cartRouter.post("/:id/products", isAuthenticated, cartController.addProduct);

// Actualizar carrito → solo propietario
cartRouter.put("/:id", isAuthenticated, cartController.updateCart);

// Eliminar carrito → solo admin
cartRouter.delete("/:id", isAuthenticated, authorizeRole("admin"), cartController.deleteCart);

export default cartRouter;
