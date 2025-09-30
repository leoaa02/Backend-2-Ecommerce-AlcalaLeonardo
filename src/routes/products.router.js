import { Router } from "express";
import { ProductController } from "../controllers/product-controller.js";
import { productRepository } from "../repositories/product-repository.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import { authorizeRole } from "../middlewares/roles.middleware.js";

const router = Router();
const productController = new ProductController(productRepository);

// Solo autenticados pueden ver productos
router.get("/", isAuthenticated, productController.getAll.bind(productController));
router.get("/:id", isAuthenticated, productController.getById.bind(productController));

// Solo admin puede crear, actualizar o eliminar productos
router.post("/", isAuthenticated, authorizeRole("admin"), productController.create.bind(productController));
router.put("/:id", isAuthenticated, authorizeRole("admin"), productController.update.bind(productController));
router.delete("/:id", isAuthenticated, authorizeRole("admin"), productController.delete.bind(productController));

export default router;
