import { verifyToken } from '../utils/jwt.js';

export const authToken = (req, res, next) => {
  // Extraemos la cookie llamada 'currentUser'
  const token = req.cookies && req.cookies.currentUser;

  if (!token) {
    return res.status(401).json({ status: 'error', message: 'No autenticado' });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ status: 'error', message: 'Token inválido o expirado' });
  }

  req.user = decoded;
  next();
};