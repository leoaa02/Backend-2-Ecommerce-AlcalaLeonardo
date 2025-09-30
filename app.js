import express from 'express';
import mongoose from 'mongoose';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import handlebars from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import passport from 'passport';
import initializePassport from './src/config/passport.config.js';
import cookieParser from 'cookie-parser'; 



// Routers
import userRouter from './src/routes/userRouter.js';
import sessionsRouter from './src/routes/sessions.router.js';
import productsRouter from './src/routes/products.router.js';
import cartRouter from './src/routes/cart.routes.js';
import ticketRouter from './src/routes/ticket.routes.js';
import authRouter from './src/routes/auth.routes.js';
import viewsRouter from './src/routes/views.routes.js';
// Middlewares
import { errorHandler } from './src/middlewares/error-handler.js';

// Configuración de variables de entorno
dotenv.config();

// Para resolver __dirname en ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
//  Archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

//  Conexión con MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Conexión establecida con MongoDB'))
  .catch((err) => console.error('❌ Error al conectar con MongoDB:', err));

//  Configuración de sesión con Mongo
app.use(cookieParser());
app.use(session({
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 } // 1 hora
}));

//  Inicializar Passport

initializePassport();  
app.use(passport.initialize());
app.use(passport.session());

//  Middlewares globales
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  Handlebars
app.engine("handlebars", handlebars.engine({
    helpers: {
        eq: (a, b) => a === b
    }
}));
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'src', 'views'));

app.use("/", viewsRouter);
//  Rutas con prefijo /api
app.use('/api/users', userRouter);
app.use('/api/sessions', sessionsRouter);
app.use('/api/products', productsRouter);
app.use("/api/carts", cartRouter);
app.use("/api/tickets", ticketRouter);
app.use("/api/auth", authRouter);


//  Middleware de errores (al final)
app.use(errorHandler);

//  Levantar servidor
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
