import mongoose from "mongoose";

const userCollection = "users";

const userSchema = new mongoose.Schema({
    first_name: {
    type: String,
    required: true
    },
    last_name: {
    type: String,
    required: true
    },
    email: {
    type: String,
    unique: true,
    required: true
    },
    age: {
    type: Number,
    required: true
    },
    password: {
    type: String,
    required: true
    },
    cart: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "carts", // referencia a la colección de carritos
    default: null
    },
    role: {
    type: String,
    enum: ["user", "admin"], // opcional: restringe valores
    default: "user"
    }
}, {
  timestamps: true // crea createdAt y updatedAt automáticamente
});

const userModel = mongoose.model(userCollection, userSchema);

export default userModel;
