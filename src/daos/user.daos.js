import userModel from "../models/userModel";

export default class UserDAO {
    async createUser(userData) {
    return await userModel.create(userData);
    }

    async getUserByEmail(email) {
    return await userModel.findOne({ email });
    }

    async getUserById(id) {
    return await userModel.findById(id);
    }

    async getAllUsers() {
    return await userModel.find();
    }

    async updateUser(id, data) {
    return await userModel.findByIdAndUpdate(id, data, { new: true });
    }

    async deleteUser(id) {
    return await userModel.findByIdAndDelete(id);
    }
}
