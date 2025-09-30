import productModel from '../models/product-model.js';
import MongoDao from './mongo-dao.js';


export default class ProductDAO {
    async create(productData) {
    return await productModel.create(productData);
    }

    async getById(id) {
    return await productModel.findById(id);
    }

    async getAll() {
    return await productModel.find();
    }

    async update(id, data) {
    return await productModel.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id) {
    return await productModel.findByIdAndDelete(id);
    }
}