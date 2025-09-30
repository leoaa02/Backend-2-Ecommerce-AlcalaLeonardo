import { cartRepository } from "../repositories/cart-repository.js";
import productModel from "../models/product-model.js";

class CartService {
    // Crear carrito
    async createCart(userId) {
        return await cartRepository.createCart(userId);
    }

    // Obtener carrito por usuario
    async getCartByUser(userId) {
        return await cartRepository.getCartByUser(userId);
    }

    // Obtener carrito por ID
    async getCartById(id) {
        return await cartRepository.getCartById(id);
    }

    // Obtener todos los carritos (solo admin)
    async getAllCarts() {
        return await cartRepository.getAllCarts();
    }

    // Agregar producto al carrito
    async addProduct(cartId, productId, quantity = 1) {
        return await cartRepository.addProduct(cartId, productId, quantity);
    }

    // Actualizar carrito
    async updateCart(cartId, data) {
        return await cartRepository.updateCart(cartId, data);
    }

    // Eliminar carrito
    async deleteCart(cartId) {
        return await cartRepository.deleteCart(cartId);
    }

    // Obtener producto completo por ID
    async getProductById(productId) {
        const product = await productModel.findById(productId).lean();
        if (!product) throw new Error("Producto no encontrado");
        return product;
    }
}

export const cartService = new CartService();
