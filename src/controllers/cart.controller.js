import { cartService } from "../services/cart.service.js";

export class CartController {
    createCart = async (req, res, next) => {
        try {
            const userId = req.session.user.id;
            const cart = await cartService.getCartByUser(userId);
            req.session.user.cartId = cart._id.toString();
            res.redirect("/home");
        } catch (error) {
            next(error);
        }
    };

    getByUser = async (req, res, next) => {
        try {
            const userId = req.session.user.id;
            const cart = await cartService.getCartByUser(userId);

            // Calcular total de forma segura
            const total = (cart.cartItems || []).reduce(
                (sum, item) => sum + (item.product?.price || 0) * item.quantity,
                0
            );

            res.render("cart", { title: "Mi Carrito", cart, total, user: req.session.user });
        } catch (error) {
            console.error(error);
            res.render("cart", { title: "Mi Carrito", cart: { cartItems: [] }, total: 0, user: req.session.user, error: "Error cargando carrito" });
        }
    };

    addProduct = async (req, res, next) => {
        try {
            let cartId = req.session.user.cartId;
            if (!cartId) {
                const cart = await cartService.createCart(req.session.user.id);
                cartId = cart._id.toString();
                req.session.user.cartId = cartId;
            }

            const { productId, quantity } = req.body;
            await cartService.addProduct(cartId, productId, quantity || 1);
            res.redirect("/home");
        } catch (error) {
            next(error);
        }
    };
}

export const cartController = new CartController();
