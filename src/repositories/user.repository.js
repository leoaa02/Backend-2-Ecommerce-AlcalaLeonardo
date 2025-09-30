import { get } from "mongoose";
import UserDAO from "../daos/user.daos.js";
import { create } from "connect-mongo";

export default class UserRepository {
    constructor() {
        this.userDAO = new UserDAO();
    } 
getAll = async () => {
    try {
        return await this.UserDAO.getAll();
    } catch (error) {
        throw new Error(error);
    }  }
getById = async (id) => {
    try {
        const user = await this.UserDAO.getById(id);
        if (!user) throw new Error('User not found');
        return user;
    } catch (error) {
        throw new Error(error);
    } }
create = async (body) => {
    try {
        const user = await this.UserDAO.create(body);
        if (!user) throw new Error('User not created');
        return user;
    } catch (error) {
        throw new Error(error);
    } }
update = async (id, body) => {
    try {
        const user = await this.UserDAO.update(id, body);
        if (!user) throw new Error('User not found');
        return user;
    } catch (error) {
        throw new Error(error);
    } }
delete = async (id) => {
    try {
        const user = await this.UserDAO.delete(id);
        if (!user) throw new Error('User not found');
        return user;
    } catch (error) {
        throw new Error(error); 

} }  }