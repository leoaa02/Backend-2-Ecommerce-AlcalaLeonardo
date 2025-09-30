import ProductDAO from "../daos/product-dao.js";
import { productRepository } from "../repositories/product-repository.js";

class ProductService {
    getAll = async () => {
        return await productRepository.getAll();
    }

    getById = async (id) => {
        return await productRepository.getById(id);
    }

    create = async (data) => {
        return await productRepository.create(data);
    }

    update = async (id, data) => {
        return await productRepository.update(id, data);
    }

    delete = async (id) => {
        return await productRepository.delete(id);
    }
}

export const productService = new ProductService();
