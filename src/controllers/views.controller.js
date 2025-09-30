import productModel from "../models/product-model.js";
import cartModel from "../models/cartModel.js";

// Login view
export const loginUserView = (req, res) => {
  res.render("login", { title: "Login" });
};

// Register view
export const registerUserView = (req, res) => {
  res.render("register", { title: "Registro" });
};

// Home view con productos
// Home view
export const homeView = async (req, res) => {
  try {
    const products = await productModel.find({});
    res.render("home", { 
      title: "Home", 
      products,
      user: req.session.user 
    });
  } catch (error) {
    res.status(500).send("Error cargando productos");
  }
};

// Carrito view con items y total
export const cartView = async (req, res) => {
  try {
    const cart = await cartModel.findOne({ user: req.user._id }).populate("products.product");
    const cartItems = cart?.products || [];
    const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    res.render("cart", { title: "Carrito", cartItems, total });
  } catch (error) {
    res.status(500).send("Error cargando el carrito");
  }
};
