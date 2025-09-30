// src/utils/custom-error.js
const CustomError = (res, error, status = 500) => {
    console.error(error);
    res.status(status).json({ message: error.message });
};

export default CustomError;
