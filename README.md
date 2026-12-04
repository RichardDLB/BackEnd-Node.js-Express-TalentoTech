# API REST de Productos - Proyecto Final (Node.js + Express + Firestore)

API REST para administrar un catálogo de productos en **Firebase Firestore**, con autenticación mediante **JWT (Bearer Token)** y arquitectura en capas (`routes`, `controllers`, `services`, `models`, `middlewares`, `config`).

## Requisitos previos

- Node.js 18+
- Proyecto de Firebase con Cloud Firestore habilitado

## Instalación y configuración

1. Instalar dependencias:
   ```bash
   npm install
   ```

2. Crear un archivo `.env` en la raíz del proyecto tomando como referencia `.env.example`:
   ```env
   PORT=3000

   FIREBASE_API_KEY=
   FIREBASE_AUTH_DOMAIN=
   FIREBASE_PROJECT_ID=
   FIREBASE_STORAGE_BUCKET=
   FIREBASE_MESSAGING_SENDER_ID=
   FIREBASE_APP_ID=

   JWT_SECRET=
   ```

3. Iniciar el servidor:
   ```bash
   npm run start
   ```

## Estructura del proyecto

```text
├── index.js
├── package.json
├── .env.example
└── src/
    ├── config/
    │   └── firebase.js
    ├── controllers/
    │   ├── auth.controller.js
    │   └── products.controller.js
    ├── middlewares/
    │   └── auth.middleware.js
    ├── models/
    │   ├── products.model.js
    │   └── user.model.js
    ├── routes/
    │   ├── auth.routes.js
    │   └── products.routes.js
    └── services/
        ├── auth.service.js
        └── products.service.js
```

## Endpoints

### Autenticación

- `POST /auth/register` — Registra un nuevo usuario (`{ "email": "...", "password": "..." }`).
- `POST /auth/login` — Valida credenciales y devuelve un JWT (`{ "token": "...", "type": "Bearer" }`).

Para acceder a las rutas protegidas, enviar el header:
```http
Authorization: Bearer <token>
```

### Productos

- `GET /api/products` — Devuelve todos los productos (acepta filtro opcional `?categoriaId=...`).
- `GET /api/products/:id` 🔒 — Devuelve el producto con el ID indicado.
- `POST /api/products/create` 🔒 — Crea un nuevo producto (`{ "name": "...", "price": 100, "categoriaId": 1 }`).
- `PUT /api/products/:id` 🔒 — Actualiza un producto existente.
- `DELETE /api/products/:id` 🔒 — Elimina el producto con el ID indicado.

## Códigos de respuesta

- `200` / `201`: Operación exitosa.
- `400`: Error en los datos o JSON de la petición.
- `401`: Token no proporcionado o credenciales inválidas.
- `403`: Token inválido o expirado.
- `404`: Ruta o recurso no encontrado.
- `500`: Error interno del servidor o de conexión con Firestore.
