import { Router } from 'express';
import userModel from '../models/userModel.js';
import { hashPassword, isValidPassword } from '../utils/utils.js'; // Importa las funciones de hash

const userRouter = Router();

// 🔹 GET (todos los usuarios)
userRouter.get('/', async (req, res) => {
    try {
        const result = await userModel.find().lean();
        res.send({ status: 'success', payload: result });
    } catch (error) {
        res.status(500).send({ status: 'error', message: error.message });
    }
});

// 🔹 GET (un usuario por ID)
userRouter.get('/:uid', async (req, res) => {
    const uid = req.params.uid;
    try {
        const user = await userModel.findById(uid).lean();
        if (!user) {
            return res.status(404).send({ status: 'error', message: 'User not found' });
        }
        res.send({ status: 'success', payload: user });
    } catch (error) {
        res.status(400).send({ status: 'error', message: error.message });
    }
});

// 🔹 POST (crear un usuario)
userRouter.post('/', async (req, res) => {
    const { first_name, last_name, email, age, password } = req.body;
    try {
        // Validación básica
        if (!first_name || !last_name || !email || !age || !password) {
            return res.status(400).send({ status: 'error', message: 'Missing required fields' });
        }

        // Hashear la contraseña antes de guardar
        const hashedPassword = hashPassword(password);
        
        const result = await userModel.create({
            first_name,
            last_name,
            email,
            age,
            password: hashedPassword,
            role: 'user',
            cart: null 
        });

        res.status(201).send({ status: 'success', payload: result });
    } catch (error) {
        res.status(400).send({ status: 'error', message: error.message });
    }
});

// 🔹 PUT (actualizar un usuario)
userRouter.put('/:uid', async (req, res) => {
    const uid = req.params.uid;
    const { first_name, last_name, email, age, password } = req.body;
    try {
        const user = await userModel.findById(uid);
        if (!user) {
            return res.status(404).send({ status: 'error', message: 'User not found' });
        }

        const updates = {};
        if (first_name) updates.first_name = first_name;
        if (last_name) updates.last_name = last_name;
        if (email) updates.email = email;
        if (age) updates.age = age;
        if (password) updates.password = hashPassword(password);

        const updatedUser = await userModel.findByIdAndUpdate(uid, { $set: updates }, { new: true });
        res.send({ status: 'success', payload: updatedUser });


    } catch (error) {
        res.status(400).send({ status: 'error', message: error.message });
    }
});

// 🔹 DELETE (eliminar un usuario)
userRouter.delete('/:uid', async (req, res) => {
    const uid = req.params.uid;
    try {
        const result = await userModel.deleteOne({ _id: uid });
        res.status(200).send({ status: 'success', payload: result });
    } catch (error) {
        res.status(400).send({ status: 'error', message: error.message });
    }
});

export default userRouter;