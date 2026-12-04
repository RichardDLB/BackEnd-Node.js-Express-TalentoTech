import * as authService from '../services/auth.service.js';

export const register = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (
            typeof email !== 'string' ||
            !email.trim() ||
            typeof password !== 'string' ||
            password.length < 6
        ) {
            return res.status(400).json({
                error: 'El email y el password son requeridos y el password debe tener al menos 6 caracteres'
            });
        }

        const user = await authService.registerUser({ email, password });
        res.status(201).json(user);
    } catch (error) {
        console.error('Error al registrar usuario:', error);
        const status = error.status || 500;
        res.status(status).json({
            error: status === 500 ? 'Error al registrar el usuario' : error.message
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (
            typeof email !== 'string' ||
            !email.trim() ||
            typeof password !== 'string' ||
            !password
        ) {
            return res.status(400).json({
                error: 'El email y el password son requeridos'
            });
        }

        const authData = await authService.loginUser({ email, password });
        res.status(200).json(authData);
    } catch (error) {
        console.error('Error al iniciar sesión:', error);
        const status = error.status || 500;
        res.status(status).json({
            error: status === 500 ? 'Error al iniciar sesión' : error.message
        });
    }
};
