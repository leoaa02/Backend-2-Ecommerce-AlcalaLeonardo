import { Router } from "express";
import { loginUser, registerUser } from "../controllers/auth.controller.js";

const authRouter = Router();

// Registro
authRouter.post("/register", registerUser);

// Login
authRouter.post("/login", loginUser);


// Logout
authRouter.get("/logout", (req, res) => {
    req.session.destroy((err) => {
    if (err) return res.status(500).send("Error cerrando sesión");
    res.redirect("/login");
    });
});

export default authRouter;
