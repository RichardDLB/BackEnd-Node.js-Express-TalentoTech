import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

import productsRouter from './src/routes/products.routes.js';
import authRouter from './src/routes/auth.routes.js';

const app = express();

// Middlewares globales
app.use(cors());
app.use(bodyParser.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

// Ruta base de estado
app.get('/', (req, res) => {
    res.json({ message: 'API de Productos funcionando correctamente' });
});

// Rutas de la aplicación
app.use('/api/products', productsRouter);
app.use('/auth', authRouter);

// Middleware para rutas desconocidas (404)
app.use((req, res) => {
    res.status(404).json({
        error: `Ruta no encontrada: ${req.method} ${req.originalUrl}`
    });
});

// Middleware global de manejo de errores (400 / 500)
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'JSON inválido en el cuerpo de la petición' });
    }

    console.error('Error inesperado:', err);
    res.status(err.status || 500).json({
        error: err.message || 'Error interno del servidor'
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
