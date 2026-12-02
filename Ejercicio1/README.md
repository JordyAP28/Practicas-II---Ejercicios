# Gestor de productos

## Ejecutar el proyecto

1. En `backend`, ejecuta `npm install`. Si ya tienes un archivo `.env`, agrega las variables de autenticación que aparecen en `.env.example`. Si todavía necesitas crearlo, usa el ejemplo como plantilla.
2. Configura la URI de MongoDB, el usuario de práctica, su contraseña y un secreto aleatorio para JWT. Inicia el backend con `npm run dev`. El frontend espera que la API esté en el puerto 3000. Si lo cambias, ajusta también el proxy en `frontend/vite.config.js`.
3. En otra terminal, entra en `frontend`, ejecuta `npm install` y luego `npm run dev`. Abre [localhost:5173](http://localhost:5173).

La pantalla consulta `GET /api/productos` con `useEffect`, guarda el resultado en `useState`, filtra por nombre con `filter` y muestra los productos con `map`. Si la lista está vacía, puedes agregar un producto con `POST /api/productos` y recargar la página.

## Probar la ruta protegida

1. Envía un `POST /api/auth/login` con los campos JSON `usuario` y `password` configurados en `.env`.
2. Copia el `token` de la respuesta y envía un `GET /api/auth/perfil` con el encabezado `Authorization: Bearer <token>`.
3. Repite la solicitud sin el token para comprobar que responde con HTTP 401.
