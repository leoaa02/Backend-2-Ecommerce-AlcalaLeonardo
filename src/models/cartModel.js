// models/cartModel.js
import mongoose from "mongoose";

const cartCollection = "carts";

const cartSchema = new mongoose.Schema({
    products: [
    {
        product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "product", 
        },
        quantity: {
        type: Number,
        default: 1,
        },
    },
    ],
});

const CartModel = mongoose.model(cartCollection, cartSchema);

export default CartModel;
