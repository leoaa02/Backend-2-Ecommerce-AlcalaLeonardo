import CartModel from "../models/cartModel.js";

export default class CartDAO {
  async createCart(userId) {
    return await CartModel.create({ user: userId, products: [] });
  }

  async getCartByUser(userId) {
    return await CartModel.findOne({ user: userId }).populate("products.product");
  }

  async getCartById(cartId) {
    return await CartModel.findById(cartId).populate("products.product");
  }

  async getAllCarts() {
    return await CartModel.find().populate("products.product");
  }

  async addProduct(cartId, productId, quantity) {
    const cart = await CartModel.findById(cartId);
    if (!cart) throw new Error("Cart not found");

    const existingProduct = cart.products.find(
      (p) => p.product.toString() === productId
    );

    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      cart.products.push({ product: productId, quantity });
    }

    return await cart.save();
  }

  async updateCart(cartId, data) {
    return await CartModel.findByIdAndUpdate(cartId, data, { new: true });
  }

  async deleteCart(cartId) {
    return await CartModel.findByIdAndDelete(cartId);
  }
}
