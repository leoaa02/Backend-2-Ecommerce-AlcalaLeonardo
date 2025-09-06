
import express from "express";

const router = express.Router();

// Vista de inicio
router.get("/", (req, res) => {
  res.render("home", { title: "Bienvenido a la App" });
});

// Vista de login
router.get("/login", (req, res) => {
  res.render("login", { title: "Iniciar Sesión" });
});

// Vista de registro
router.get("/register", (req, res) => {
  res.render("register", { title: "Registro de Usuario" });
});

// Vista de perfil
router.get("/profile", (req, res) => {
  // Si usás sesiones:
  const user = req.session?.user || null;

  if (!user) {
    return res.redirect("/login");
  }

  res.render("profile", {
    title: "Mi Perfil",
    user,
  });
});

export default router;
