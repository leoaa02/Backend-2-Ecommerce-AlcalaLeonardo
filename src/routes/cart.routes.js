import { Router } from "express";
import { cartController } from "../controllers/cart.controller.js";
import { isLoggedIn } from "../middlewares/auth.middleware.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const cartRouter = Router();

// Crear carrito (opcional, se crea al agregar productos)
cartRouter.post("/", isLoggedIn, cartController.createCart);

// Ver carrito del usuario
cartRouter.get("/", isLoggedIn, cartController.getByUser);

// Agregar producto al carrito usando cartId de sesión
cartRouter.post("/:id/products", isLoggedIn, cartController.addProduct);
cartRouter.post("/products", isAuthenticated, cartController.addProduct);


export default cartRouter;
