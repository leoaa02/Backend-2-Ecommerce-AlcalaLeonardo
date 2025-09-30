import CartDAO from "../daos/cart.dao.js";

class CartRepository {
    constructor(dao) {
        this.dao = dao;
    }

    async createCart(userId) {
        return await this.dao.createCart(userId);
    }

    async getCartByUser(userId) {
        let cart = await this.dao.getCartByUser(userId);

        // Si no existe carrito, creamos uno vacío
        if (!cart) {
            cart = await this.createCart(userId);
            cart.cartItems = [];
        } else {
        
            const populatedItems = await Promise.all(
                (cart.cartItems || []).map(async (item) => {
                    const product = await this.dao.getProductById(item.productId);
                    return { product, quantity: item.quantity };
                })
            );
            cart = { ...cart.toObject(), cartItems: populatedItems };
        }

        return cart;
    }

    async getCartById(id) {
        return await this.dao.getCartById(id);
    }

    async getAllCarts() {
        return await this.dao.getAllCarts();
    }

    async addProduct(cartId, productId, quantity) {
        return await this.dao.addProduct(cartId, productId, quantity);
    }

    async updateCart(cartId, data) {
        return await this.dao.updateCart(cartId, data);
    }

    async deleteCart(cartId) {
        return await this.dao.deleteCart(cartId);
    }
}

export const cartRepository = new CartRepository(new CartDAO());
