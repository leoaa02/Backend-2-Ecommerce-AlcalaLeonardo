import userModel from "../models/userModel.js"; 
import UserDTO from "../dtos/user.dto.js";
import bcrypt from "bcrypt";

const canAccessUser = (reqUser, targetUserId) => {
  return reqUser.role === "admin" || reqUser.id === targetUserId;
};

// 📍 Obtener todos los usuarios → solo admin
export const getUsers = async (req, res) => {
  try {
    if (req.session.user.role !== "admin") {
      return res.status(403).json({ message: "Acceso denegado" });
    }

    const users = await userModel.find();
    const usersDto = users.map(user => new UserDTO(user));
    res.json(usersDto);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener usuarios", error });
  }
};

// 📍 Obtener un usuario por ID
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!canAccessUser(req.session.user, id)) {
      return res.status(403).json({ message: "Acceso denegado" });
    }

    const user = await userModel.findById(id);
    if (!user) return res.status(404).json({ message: "Usuario no encontrado" });

    const userDto = new UserDTO(user);
    res.json(userDto);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener el usuario", error });
  }
};

// 📍 Crear un nuevo usuario → solo admin
export const createUser = async (req, res) => {
  try {
    if (req.session.user.role !== "admin") {
      return res.status(403).json({ message: "Acceso denegado" });
    }

    const { password, ...rest } = req.body;

    // ✅ Encriptar contraseña antes de guardar
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({
      ...rest,
      password: hashedPassword,
    });

    await newUser.save();
    const userDto = new UserDTO(newUser);

    res.status(201).json({ message: "Usuario creado con éxito", user: userDto });
  } catch (error) {
    console.error("❌ Error al crear usuario:", error); 
    res.status(500).json({ message: "Error al crear usuario", error: error.message || error });
  }
};

// 📍 Actualizar un usuario → admin o mismo usuario
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (!canAccessUser(req.session.user, id)) {
      return res.status(403).json({ message: "Acceso denegado" });
    }

    const updateData = { ...req.body };

    // ✅ Si actualiza contraseña, la encriptamos también
    if (updateData.password) {
      updateData.password = await bcrypt.hash(updateData.password, 10);
    }

    const updatedUser = await userModel.findByIdAndUpdate(id, updateData, { new: true });
    if (!updatedUser) return res.status(404).json({ message: "Usuario no encontrado" });

    const userDto = new UserDTO(updatedUser);
    res.json({ message: "Usuario actualizado", user: userDto });
  } catch (error) {
    res.status(400).json({ message: "Error al actualizar usuario", error });
  }
};

// 📍 Eliminar un usuario → solo admin
export const deleteUser = async (req, res) => {
  try {
    if (req.session.user.role !== "admin") {
      return res.status(403).json({ message: "Acceso denegado" });
    }

    const { id } = req.params;
    const deletedUser = await userModel.findByIdAndDelete(id);
    if (!deletedUser) return res.status(404).json({ message: "Usuario no encontrado" });

    res.json({ message: "Usuario eliminado" });
  } catch (error) {
    res.status(500).json({
      message: "Error al eliminar usuario",
      error: error.message || error,
    });
  }  }