import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { create, findByEmail } from '../models/user.model.js';

export const registerUser = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await findByEmail(normalizedEmail);
    if (existingUser) {
        const error = new Error('El usuario ya está registrado');
        error.status = 400;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await create({ email: normalizedEmail, password: hashedPassword });

    return { id: user.id, email: user.email };
};

export const loginUser = async ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();

    const user = await findByEmail(normalizedEmail);
    if (!user) {
        const error = new Error('Credenciales inválidas');
        error.status = 401;
        throw error;
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        const error = new Error('Credenciales inválidas');
        error.status = 401;
        throw error;
    }

    if (!process.env.JWT_SECRET) {
        const error = new Error('JWT_SECRET no está configurado en el servidor');
        error.status = 500;
        throw error;
    }

    const token = jwt.sign(
        { id: user.id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    return {
        token,
        type: 'Bearer'
    };
};
