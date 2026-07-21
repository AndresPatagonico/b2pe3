import { userModel } from '../models/User.js';
import { createHash, isValidPassword } from '../utils/hash.js';
import { generateToken } from '../utils/jwt.js';

export const registerUser = async (req, res) => {
  try {
    const { first_name, last_name, email, password, role } = req.body;

    if (!first_name || !last_name || !email || !password) {
      return res.status(400).json({ status: 'error', message: 'Todos los campos son obligatorios' });
    }

    const normalizedEmail = email.toLowerCase();
    const exists = await userModel.findOne({ email: normalizedEmail });
    if (exists) {
      return res.status(400).json({ status: 'error', message: 'El usuario ya existe' });
    }

    const hashedPassword = createHash(password);
    const newUser = await userModel.create({
      first_name,
      last_name,
      email: normalizedEmail,
      password: hashedPassword,
      role: role || 'user'
    });

    // Ocultamos la contraseña en la respuesta
    const userResponse = {
      id: newUser._id,
      first_name: newUser.first_name,
      last_name: newUser.last_name,
      email: newUser.email,
      role: newUser.role
    };

    res.status(201).json({ status: 'success', payload: userResponse });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ status: 'error', message: 'Email y contraseña requeridos' });
    }

    const normalizedEmail = email.toLowerCase();
    const user = await userModel.findOne({ email: normalizedEmail });

    // Mensaje genérico de seguridad para no revelar si falló el email o la contraseña
    if (!user || !isValidPassword(user, password)) {
      return res.status(401).json({ status: 'error', message: 'Credenciales inválidas' });
    }

    const token = generateToken(user);

    const isProduction = process.env.NODE_ENV === 'production';

    // Seteamos la cookie 'currentUser'
    res.cookie('currentUser', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 3600000, // 1 hora
      secure: isProduction
    });

    res.status(200).json({ status: 'success', message: 'Login correcto' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const getCurrentUser = (req, res) => {
  // req.user ya viene poblado y validado gracias al middleware authToken
  res.status(200).json({ status: 'success', payload: req.user });
};

export const logoutUser = (req, res) => {
  res.clearCookie('currentUser');
  res.status(200).json({ status: 'success', message: 'Sesión cerrada' });
};