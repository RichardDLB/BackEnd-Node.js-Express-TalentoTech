import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { create, findByEmail } from "../models/user.model.js";

export const register = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password || password.length < 6) {
            return res.status(400).json({ message: 'El email y el password son requeridos y el password debe tener al menos 6 caracteres' });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await findByEmail(normalizedEmail);
        if (existingUser) {
            return res.status(400).json({ message: 'El usuario ya esta registrado' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await create({ email: normalizedEmail, password: hashedPassword });

        res.status(201).send({ id: user.id, email: user.email });
    } catch (error) {
        console.error("Error al registrar usuario:", error);
        res.status(500).json({ error: 'Error al registrar el usuario' });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) {
            return res.status(400).json({ message: 'El email y el password son requeridos' });
        }

        const user = await findByEmail(email.trim().toLowerCase());

        if (!user) {
            return res.status(401).json({ message: 'Error de usuario o contraseña' });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Error de usuario o contraseña' });
        }

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({ token });
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
        res.status(500).json({ error: 'Error al iniciar sesión' });
    }
};