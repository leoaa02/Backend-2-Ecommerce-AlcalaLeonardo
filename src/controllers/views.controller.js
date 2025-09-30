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
export const homeView = async (req, res) => {
  try {
    const products = await productModel.find().lean();
    res.render("home", { 
      title: "Bienvenido a la App", 
      products,
      user: req.session.user 
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error cargando productos");
  }
};

// Carrito view con items y total
export const cartView = async (req, res) => {
  try {
    const userId = req.session.user.id;
    let cart = await cartModel.findOne({ user: userId }).populate("products.product").lean();

    // Si no tiene carrito, lo creamos
    if (!cart) {
      cart = await cartModel.create({ user: userId, products: [] });
      req.session.user.cartId = cart._id.toString();
      cart.products = [];
    }

    const cartItems = cart.products || [];
    const total = cartItems.reduce((acc, item) => acc + (item.product?.price || 0) * item.quantity, 0);

    res.render("cart", { 
      title: "Mi Carrito", 
      cart, 
      cartItems, 
      total, 
      user: req.session.user 
    });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error cargando el carrito");
  }
};
