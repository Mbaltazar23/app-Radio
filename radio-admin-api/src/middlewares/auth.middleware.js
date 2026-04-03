const { verifyToken } = require('../utils/jwt');
const { findById } = require('../services/user.service');

async function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';

    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Token no enviado',
      });
    }

    const token = authHeader.replace('Bearer ', '').trim();
    const decoded = verifyToken(token);

    const user = await findById(decoded.id);

    if (!user || !user.is_active) {
      return res.status(401).json({
        message: 'Usuario no autorizado',
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Token inválido o expirado',
    });
  }
}

module.exports = authMiddleware;