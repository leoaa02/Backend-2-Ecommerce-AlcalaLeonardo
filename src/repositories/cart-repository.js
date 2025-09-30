import CartDAO from "../daos/cart.dao.js";

class CartRepository {
    constructor(dao) {
    this.dao = dao;
    }

    async createCart(userId) {
    return await this.dao.createCart(userId);
    }

    async getCartByUser(userId) {
    return await this.dao.getCartByUser(userId);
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
