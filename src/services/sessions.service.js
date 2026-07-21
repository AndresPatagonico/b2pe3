import UsersRepository from '../repositories/users.repository.js';
import { createHash } from '../utils/hash.js';

const usersRepository = new UsersRepository();

export const registerUserService = async ({ first_name, last_name, email, password }) => {
  // 1. Validar presencia de campos obligatorios
  if (!first_name || !last_name || !email || !password) {
    throw new Error("Faltan campos obligatorios");
  }

  // 2. Normalizar email (trim + lowercase)
  const normalizedEmail = email.trim().toLowerCase();

  // 3. Validar formato básico de email y longitud de contraseña
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(normalizedEmail)) {
    throw new Error("Formato de email inválido");
  }
  if (password.length < 6) {
    throw new Error("La contraseña debe tener al menos 6 caracteres");
  }

  // 4. Verificar si el usuario ya existe
  const existingUser = await usersRepository.getUserByEmail(normalizedEmail);
  if (existingUser) {
    throw new Error("El email ya está registrado");
  }

  // 5. Hashear la contraseña
  const hashedPassword = await createHash(password);

  // 6. Guardar en MongoDB (ignorando cualquier intento externo de manipular el rol)
  const newUser = await usersRepository.createUser({
    first_name,
    last_name,
    email: normalizedEmail,
    password: hashedPassword,
    role: 'user' // Forzado por seguridad para que el body no inyecte admin u organizer
  });

  // 7. Retornar los datos limpios (sin password)
  return {
    id: newUser._id,
    first_name: newUser.first_name,
    last_name: newUser.last_name,
    email: newUser.email,
    role: newUser.role
  };
};