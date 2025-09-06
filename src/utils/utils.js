import bcrypt from "bcrypt";

// Encripta la contraseña
export const hashPassword = (password) => {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};

// Compara la contraseña ingresada con la almacenada
export const isValidPassword = (user, password) => {
    return bcrypt.compareSync(password, user.password);
};
