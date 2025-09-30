import { cartRepository } from "../repositories/cart-repository.js";

class CartService {
    async createCart(userId) {
    return await cartRepository.createCart(userId);
    }

    async getCartByUser(userId) {
    return await cartRepository.getCartByUser(userId);
    }

    async getCartById(id) {
    return await cartRepository.getCartById(id);
    }

    async getAllCarts() {
    return await cartRepository.getAllCarts();
    }

    async addProduct(cartId, productId, quantity = 1) {
    return await cartRepository.addProduct(cartId, productId, quantity);
    }

    async updateCart(cartId, data) {
    return await cartRepository.updateCart(cartId, data);
    }

    async deleteCart(cartId) {
    return await cartRepository.deleteCart(cartId);
    }
}

export const cartService = new CartService();
