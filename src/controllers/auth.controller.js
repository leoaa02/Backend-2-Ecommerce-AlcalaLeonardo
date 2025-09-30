import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";

// Registro de usuario
export const registerUser = async (req, res) => {
  const { first_name, last_name, email, password } = req.body;

  try {
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.render("register", { title: "Registro", error: "El email ya está registrado" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await userModel.create({
      first_name,
      last_name,
      email,
      password: hashedPassword,
      role: "user"
    });

    // Redirigir al login después de registrarse
    res.redirect("/login");
  } catch (error) {
    console.error(error);
    res.render("register", { title: "Registro", error: "Error al registrar usuario" });
  }
};

// Login de usuario
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await userModel.findOne({ email });
    if (!user) return res.render("login", { title: "Login", error: "Usuario o contraseña incorrecta" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.render("login", { title: "Login", error: "Usuario o contraseña incorrecta" });

    // Guardar sesión
    req.session.user = {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      first_name: user.first_name,
      last_name: user.last_name
    };

    res.redirect("/home");
  } catch (error) {
    console.error(error);
    res.render("login", { title: "Login", error: "Error al iniciar sesión" });
  }
};

// Logout
export const logoutUser = (req, res) => {
  req.session.destroy(err => {
    if (err) {
      console.error(err);
      return res.redirect("/home");
    }
    res.clearCookie("connect.sid");
    res.redirect("/login");
  });
};
