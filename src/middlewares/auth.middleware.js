import jwt from 'jsonwebtoken';

export const authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization;
    const prefix = 'Bearer ';

    if (!authHeader || !authHeader.startsWith(prefix)) {
        return res.status(401).json({ error: 'No autorizado: token no proporcionado' });
    }

    const token = authHeader.slice(prefix.length).trim();

    if (!token) {
        return res.status(401).json({ error: 'No autorizado: token vacío' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ error: 'Acceso denegado: token inválido o expirado' });
    }
};
