# MiniBlog API

## Descripción

MiniBlog es una API REST desarrollada con Node.js y Express que permite gestionar autores y publicaciones de un blog. La información se almacena en una base de datos PostgreSQL.

## Tecnologías utilizadas

- Node.js
- Express
- PostgreSQL
- JavaScript
- Jest
- Supertest

## Requisitos previos

Para ejecutar el proyecto localmente se necesita tener instalado:

- Node.js
- PostgreSQL
- npm

## Instalación

1. Clonar el repositorio.
2. Abrir una terminal en la carpeta `Desarrollo`.
3. Instalar las dependencias:

```bash
npm install
```

4. Crear una base de datos en PostgreSQL.
5. Configurar las variables de entorno utilizando el archivo `.env.example` como referencia.
6. Ejecutar los scripts `config/setup.sql` y `config/seed.sql` para crear y cargar las tablas de la base de datos.

## Variables de entorno

El proyecto utiliza las siguientes variables:

| Variable | Descripción |
|---|---|
| DB_HOST | Dirección del servidor PostgreSQL |
| DB_PORT | Puerto de PostgreSQL |
| DB_USER | Usuario de PostgreSQL |
| DB_PASSWORD | Contraseña de PostgreSQL |
| DB_NAME | Nombre de la base de datos |
| PORT | Puerto del servidor |

Se debe crear un archivo `.env` con los valores correspondientes al entorno local. Este archivo no debe subirse al repositorio.

## Ejecución

Para iniciar el servidor:

```bash
npm start
```

La API estará disponible localmente en:

`http://localhost:3000`

## Pruebas

Para ejecutar las pruebas automatizadas:

```bash
npm test
```

Las pruebas utilizan Jest y Supertest para comprobar el funcionamiento de los endpoints.

## Endpoints

### Autores

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/authors` | Obtener todos los autores |
| GET | `/authors/:id` | Obtener un autor por ID |
| POST | `/authors` | Crear un autor |
| PUT | `/authors/:id` | Actualizar un autor |
| DELETE | `/authors/:id` | Eliminar un autor |

### Publicaciones

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/posts` | Obtener todas las publicaciones |
| GET | `/posts/:id` | Obtener una publicación por ID |
| GET | `/posts/author/:authorId` | Obtener publicaciones de un autor |
| POST | `/posts` | Crear una publicación |
| PUT | `/posts/:id` | Actualizar una publicación |
| DELETE | `/posts/:id` | Eliminar una publicación |

## Documentación de la API

La documentación de los endpoints se encuentra en el archivo `openapi.json`, siguiendo la especificación OpenAPI 3.0.3.

## Despliegue

La API está desplegada utilizando Railway y se conecta a una base de datos PostgreSQL alojada en la misma plataforma.

**URL pública:** https://proyectom2briannyoria-production.up.railway.app

## Estructura del proyecto

- `config/`: contiene los scripts SQL para crear las tablas y cargar los datos iniciales.
- `routes/`: rutas de los autores y las publicaciones.
- `services/`: consultas a la base de datos.
- `_test_/`: pruebas automatizadas.
- `app.js`: configuración de Express.
- `server.js`: inicio del servidor.
- `openapi.json`: documentación de la API.
- `config/setup.sql`: creación de las tablas.
- `config/seed.sql`: datos iniciales de prueba.
