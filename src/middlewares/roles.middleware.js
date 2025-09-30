export const authorizeRole = (role) => (req, res, next) => {
    if (req.session?.user?.role === role) {
        return next();
    }
    return res.status(403).json({ error: "Forbidden: insufficient role" });
};
