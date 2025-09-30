import { cartService } from "../services/cart.service.js";

// Función auxiliar para comprobar acceso
const canAccessCart = (reqUser, cartUserId) => {
    return reqUser.role === "admin" || reqUser.id === cartUserId.toString();
};

export class CartController {
    createCart = async (req, res, next) => {
        try {
            const { userId } = req.body;
            if (!canAccessCart(req.session.user, userId)) {
                return res.status(403).json({ message: "Acceso denegado" });
            }
            const cart = await cartService.createCart(userId);
            res.status(201).json(cart);
        } catch (error) {
            next(error);
        }
    };

    getAll = async (req, res, next) => {
        try {
            if (req.session.user.role !== "admin") {
                return res.status(403).json({ message: "Acceso denegado" });
            }
            const carts = await cartService.getAllCarts();
            res.status(200).json(carts);
        } catch (error) {
            next(error);
        }
    };

    getById = async (req, res, next) => {
        try {
            const { id } = req.params;
            const cart = await cartService.getCartById(id);
            if (!cart) return res.status(404).json({ message: "Carrito no encontrado" });
            if (!canAccessCart(req.session.user, cart.userId)) {
                return res.status(403).json({ message: "Acceso denegado" });
            }
            res.status(200).json(cart);
        } catch (error) {
            next(error);
        }
    };

    getByUser = async (req, res, next) => {
        try {
            const { userId } = req.params;
            if (!canAccessCart(req.session.user, userId)) {
                return res.status(403).json({ message: "Acceso denegado" });
            }
            const cart = await cartService.getCartByUser(userId);
            res.status(200).json(cart);
        } catch (error) {
            next(error);
        }
    };

    addProduct = async (req, res, next) => {
        try {
            const { id } = req.params;
            const cart = await cartService.getCartById(id);
            if (!cart) return res.status(404).json({ message: "Carrito no encontrado" });
            if (!canAccessCart(req.session.user, cart.userId)) {
                return res.status(403).json({ message: "Acceso denegado" });
            }
            const { productId, quantity } = req.body;
            const updatedCart = await cartService.addProduct(id, productId, quantity);
            res.status(200).json(updatedCart);
        } catch (error) {
            next(error);
        }
    };

    updateCart = async (req, res, next) => {
        try {
            const { id } = req.params;
            const cart = await cartService.getCartById(id);
            if (!cart) return res.status(404).json({ message: "Carrito no encontrado" });
            if (!canAccessCart(req.session.user, cart.userId)) {
                return res.status(403).json({ message: "Acceso denegado" });
            }
            const data = req.body;
            const updated = await cartService.updateCart(id, data);
            res.status(200).json(updated);
        } catch (error) {
            next(error);
        }
    };

    deleteCart = async (req, res, next) => {
        try {
            const { id } = req.params;
            const cart = await cartService.getCartById(id);
            if (!cart) return res.status(404).json({ message: "Carrito no encontrado" });
            if (req.session.user.role !== "admin") {
                return res.status(403).json({ message: "Acceso denegado" });
            }
            await cartService.deleteCart(id);
            res.status(204).json({ message: "Carrito eliminado" });
        } catch (error) {
            next(error);
        }
    };
}

export const cartController = new CartController();
