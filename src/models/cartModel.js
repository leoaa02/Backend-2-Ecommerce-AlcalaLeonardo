// models/cartModel.js
import mongoose from "mongoose";

const cartCollection = "carts";

const cartSchema = new mongoose.Schema({
    user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true
    },
    products: [
    {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "products" },
    quantity: { type: Number, default: 1 }
    }
    ],
    createdAt: { type: Date, default: Date.now }
});

const CartModel = mongoose.model(cartCollection, cartSchema);

export default CartModel;
