const jwt = require('jsonwebtoken');
const JWT_SECRET = 'mi_clave_secreta_super_segura_123';

const verificarToken = (req, res, next) => {
    const header = req.headers['authorization'];
    if (!header) return res.status(403).json({ mensaje: "No se proporcionó un token de autenticación." });

    const token = header.split(' ')[1];
    if (!token) return res.status(403).json({ mensaje: "Formato de token inválido." });

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.usuario = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ mensaje: "Token inválido o expirado." });
    }
};

module.exports = verificarToken;