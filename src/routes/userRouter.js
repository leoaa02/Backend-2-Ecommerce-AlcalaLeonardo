import { Router } from "express";
import {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
} from "../controllers/user.controller.js";

import { isAuthenticated } from "../middlewares/auth.middleware.js";
import { authorizeRole } from "../middlewares/roles.middleware.js";

const userRouter = Router();

// 📍 Obtener todos los usuarios → solo admin
userRouter.get("/", isAuthenticated, authorizeRole("admin"), getUsers);

// 📍 Obtener un usuario por ID → admin o mismo usuario
userRouter.get("/:id", isAuthenticated, getUserById);

// 📍 Crear un nuevo usuario → solo admin
userRouter.post("/", isAuthenticated, authorizeRole("admin"), createUser);

// 📍 Actualizar un usuario → admin o mismo usuario
userRouter.put("/:id", isAuthenticated, updateUser);

// 📍 Eliminar un usuario → solo admin
userRouter.delete("/:id", isAuthenticated, authorizeRole("admin"), deleteUser);

export default userRouter;
