// Middleware para proteger rutas de API (JSON)
export const isAuthenticated = (req, res, next) => {
    if (req.session?.user) {
        return next();
    }
    return res.status(401).json({ error: "Not authenticated" });
};

// Middleware para proteger vistas 
export const isLoggedIn = (req, res, next) => {
    if (req.session?.user) {
        return next();
    }
    
    res.redirect("/login");
};
