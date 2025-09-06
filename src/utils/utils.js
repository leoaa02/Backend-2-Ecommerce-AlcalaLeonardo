import bcrypt from "bcrypt";

// Encripta la contraseña
export const hashPassword = (password) => {
    return bcrypt.hashSync(password, bcrypt.genSaltSync(10));
};

// Valida si la contraseña ingresada coincide con la almacenada (hash)
export const isValidPassword = (user, password) => {
    return bcrypt.compareSync(password, user.password);
};
