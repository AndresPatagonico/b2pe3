# EventHub API - Plataforma de Eventos e Inscripciones

Pre-entrega 1 del curso de Backend II. Estructura base arquitectonica orientada a capas para una API REST con Express y Node.js.

## Temática Elegida
Plataforma integral para la gestion, publicacion y reserva de cupos en eventos tecnologicos y conferencias.

## Tecnologias Utilizadas
* **Node.js**
* **Express.js**
* **MongoDB & Mongoose** (Modelos base configurados)
* **Dotenv**
* **ES Modules (import/export)**

## Instalacion y Configuracion

1. Clonar el repositorio:
   ```bash
   git clone <URL_DE_TU_REPOSITORIO>
   cd proyecto-eventos

## Endpoints de Autenticación

### Registrar Usuario
* **URL:** `POST /api/sessions/register`
* **Content-Type:** `application/json`
* **Body esperado:**
  ```json
  {
    "first_name": "Ana",
    "last_name": "Pérez",
    "email": "Ana@Mail.com",
    "password": "Secreta123"
  }

# Pre-entrega 3: Autenticación con JWT y Cookies

Backend desarrollado con Node.js, Express, Mongoose y JWT para la gestión segura de sesiones de usuario.

## 📋 Endpoints de la API

| Método | Ruta | Descripción |
| :--- | :--- | :--- |
| **POST** | `/api/sessions/register` | Registra un nuevo usuario en la base de datos con contraseña hasheada. |
| **POST** | `/api/sessions/login` | Valida credenciales, genera un JWT y lo almacena en una cookie HttpOnly. |
| **GET** | `/api/sessions/current` | Ruta protegida que devuelve los datos del usuario logueado mediante la cookie. |
| **POST** | `/api/sessions/logout` | Cierra la sesión eliminando la cookie de autenticación. |

### Ejemplos de uso

#### 1. Login
* **POST** `/api/sessions/login`
* **Request Body:**
  ```json
  { "email": "ana@mail.com", "password": "Secreta123" }