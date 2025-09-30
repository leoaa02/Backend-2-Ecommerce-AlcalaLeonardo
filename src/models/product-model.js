import mongoose from "mongoose";
import { Schema, model } from "mongoose";

const productCollection = "products";

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    category: { type: String, default: "general" },
    createdAt: { type: Date, default: Date.now }
});
const productModel = mongoose.model(productCollection, productSchema);
export default productModel;
