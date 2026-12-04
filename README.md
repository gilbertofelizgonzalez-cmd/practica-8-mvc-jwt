# Práctica 8 - Arquitectura MVC y autenticación con JWT

API REST de productos (Práctica 7) reorganizada en MVC, con registro e inicio de sesión de usuarios.

## Cómo correrla

1. `npm install`
2. Crear un archivo `.env` con:
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/tienda
   PORT=3000
   JWT_SECRET=una_clave_larga_y_secreta
   ```
3. `npm run dev`

## Rutas

| Método | Ruta | Protegida |
|---|---|---|
| POST | /auth/registro | No |
| POST | /auth/login | No |
| GET | /productos | No |
| GET | /productos/:id | No |
| POST | /productos | Sí (token) |
| PUT | /productos/:id | Sí (token) |
| DELETE | /productos/:id | Sí (token) |

Las rutas protegidas necesitan el header `Authorization: Bearer <token>`.
