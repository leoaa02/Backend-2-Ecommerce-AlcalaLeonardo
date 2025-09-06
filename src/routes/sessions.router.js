import { Router } from "express";
import userModel from "../models/userModel.js";
import { hashPassword, isValidPassword } from "../utils/utils.js";
import jwt from "jsonwebtoken";
import passport from "passport";

const router = Router();

// 🔹 Admin hardcodeado
const isAdmin = (email, password) => {
    return email === "adminCoder@coder.com" && password === "admin123";
};

// 👉 Vista de login
router.get("/login", (req, res) => {
    res.render("login", { title: "Iniciar Sesión" });
});

// 👉 Vista de registro
router.get("/register", (req, res) => {
    res.render("register", { title: "Registro de Usuario" });
});

// 👉 Registro
router.post("/register", async (req, res) => {
    try {
        const { first_name, last_name, email, age, password } = req.body;

        // Chequeamos si ya existe
        const userExists = await userModel.findOne({ email });
        if (userExists) {
            return res.status(400).send("El usuario ya existe");
        }

        // Creamos usuario
        const newUser = await userModel.create({
            first_name,
            last_name,
            email,
            age,
            password: hashPassword(password),
            role: isAdmin(email, password) ? "admin" : "user",
        });

        console.log("✅ Usuario registrado:", newUser.email);
        res.redirect("/api/sessions/login"); // <-- corregido
    } catch (error) {
        console.error("❌ Error en register:", error);
        res.status(500).send("Error al registrar usuario");
    }
});

// 👉 Login con JWT
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(401).send("Usuario no encontrado");
        }

        if (!isValidPassword(user, password)) {
            return res.status(401).send("Contraseña inválida");
        }

        // 🔹 Generamos el token con TODOS los datos
        const token = jwt.sign(
            {
                id: user._id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                age: user.age,
                role: user.role,
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        // 🔹 Enviamos la cookie y redirigimos
        res.cookie("coderCookieToken", token, {
            maxAge: 60 * 60 * 1000,
            httpOnly: true,
        }).redirect("/api/sessions/current");

    } catch (error) {
        console.error("❌ Error en login:", error);
        res.status(500).send("Error al iniciar sesión");
    }
});
// 👉 Logout
router.get("/logout", (req, res) => {
    res.clearCookie("coderCookieToken").redirect("/api/sessions/login");
});

// 👉 Current (devuelve perfil o JSON)
router.get("/current", passport.authenticate("jwt", { session: false }), (req, res) => {
    if (!req.user) {
        return res.status(401).send("No hay usuario autenticado");
    }
    res.render("profile", { user: req.user });
});

export default router;
