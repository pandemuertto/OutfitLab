# Backend - OutfitLab

API de registro e inicio de sesión. Escucha en el puerto 3000.

- `POST /api/auth/register` con `nombre`, `email` y `password`
- `POST /api/auth/login` con `email` y `password`

Las dos responden `{ "success": true }` cuando salen bien.

## Arrancar

1. Instala PostgreSQL y deja el servicio corriendo. En el instalador de Windows anota la contraseña del usuario `postgres`.
2. Copia `.env.example` a `.env`. Si tu contraseña no es `postgres`, cámbiala en `DATABASE_URL`.
3. Instala y arranca:

```bash
npm install
npm start
```

Tiene que aparecer `API en http://localhost:3000`. La base `outfitlab` y la tabla `usuarios` se crean solas.

Con la app abierta en el navegador de la misma computadora, regístrate y entra con ese correo. El teléfono no llega a `localhost` de tu PC.
