// Middleware para proteger rutas de API (JSON)
export const isAuthenticated = (req, res, next) => {
    if (req.session?.user) {
        return next();
    }
    return res.status(401).json({ error: "Not authenticated" });
};

// Middleware para proteger vistas (HTML)
export const isLoggedIn = (req, res, next) => {
    if (req.session?.user) {
        return next();
    }
    // Si no hay sesión, redirige al login
    res.redirect("/login");
};
