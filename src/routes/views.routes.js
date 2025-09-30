import { Router } from "express";
import { loginUserView, registerUserView } from "../controllers/views.controller.js";
import { isLoggedIn } from "../middlewares/auth.middleware.js";
import productModel from "../models/product-model.js";
import { cartController } from "../controllers/cart.controller.js";

const viewsRouter = Router();

viewsRouter.use((req, res, next) => {
  res.locals.user = req.session?.user || null;
  next();
});

viewsRouter.get("/login", (req, res) => {
  if (req.session?.user) return res.redirect("/home");
  loginUserView(req, res);
});

viewsRouter.get("/register", (req, res) => {
  if (req.session?.user) return res.redirect("/home");
  registerUserView(req, res);
});

viewsRouter.get("/home", isLoggedIn, async (req, res) => {
  try {
    const products = await productModel.find().lean();
    res.render("home", { title: "Bienvenido a la App", products, user: req.session.user });
  } catch (error) {
    console.error(error);
    res.status(500).send("Error cargando productos");
  }
});

viewsRouter.get("/cart", isLoggedIn, async (req, res, next) => {
  await cartController.getByUser(req, res, next);
});

viewsRouter.get("/profile", isLoggedIn, (req, res) => {
  const user = req.session.user;
  res.render("profile", { title: "Mi Perfil", user });
});

export default viewsRouter;
