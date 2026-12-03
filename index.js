import express from "express";
import cors from "cors";

import productsRouter from "./src/routes/products.routes.js";
import categoriasRouter from "./src/routes/categorias.routes.js";
import authRouter from "./src/routes/auth.router.js";

// 1. Crear la aplicación de Express (el servidor principal)
const app = express();

// 2. Middlewares esenciales
app.use(cors());
app.use(express.json()); // ¡Vital para poder leer el body en formato JSON en las peticiones POST!

// 3. Definir las rutas directamente en la aplicación
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.get('/', (req, res) => {
    res.send('API del curso funcionando');
});

app.use(categoriasRouter);
app.use("/api/products", productsRouter);
app.use("/api/auth", authRouter);


// 4. Iniciar el servidor
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});