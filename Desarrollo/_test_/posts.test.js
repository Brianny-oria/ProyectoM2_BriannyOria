
const request = require("supertest");
const app = require("../app");
const pool = require("../config/db");

describe("Pruebas de publicaciones", () => {

    // Comprobar que se pueden obtener todas las publicaciones
    test("GET /posts debe devolver una lista de publicaciones", async () => {
        const respuesta = await request(app).get("/posts");

        expect(respuesta.status).toBe(200);
        expect(Array.isArray(respuesta.body)).toBe(true);
    });

    // Comprobar que se pueden obtener las publicaciones de un autor
    test("GET /posts/author/:authorId debe devolver las publicaciones del autor", async () => {
        const respuesta = await request(app).get("/posts/author/1");

        expect(respuesta.status).toBe(200);
        expect(Array.isArray(respuesta.body)).toBe(true);
        expect(respuesta.body.every(post => post.author_id === 1)).toBe(true);
    });

    // Comprobar que devuelve 400 cuando el ID del autor no es válido
    test("GET /posts/author/:authorId debe devolver 400 si el ID no es válido", async () => {
        const respuesta = await request(app).get("/posts/author/abc");

        expect(respuesta.status).toBe(400);
        expect(respuesta.body.message).toBe(
            "El ID del autor debe ser un número positivo"
        );
    });

    // Comprobar que devuelve 404 cuando la publicación no existe
    test("GET /posts/:id debe devolver 404 si la publicación no existe", async () => {
        const respuesta = await request(app).get("/posts/999999");

        expect(respuesta.status).toBe(404);
        expect(respuesta.body.message).toBe("Publicación no encontrada");
    });

    // Comprobar que devuelve 400 cuando el ID no es válido
    test("GET /posts/:id debe devolver 400 si el ID no es válido", async () => {
        const respuesta = await request(app).get("/posts/abc");

        expect(respuesta.status).toBe(400);
        expect(respuesta.body.message).toBe("El ID debe ser un número positivo");
    });

    // Comprobar que se puede crear una publicación
    test("POST /posts debe crear una publicación correctamente", async () => {
        const nuevaPublicacion = {
            title: "Publicación de prueba",
            content: "Contenido creado mediante una prueba automatizada",
            author_id: 1,
            published: false
        };

        const respuesta = await request(app)
            .post("/posts")
            .send(nuevaPublicacion);

        expect(respuesta.status).toBe(201);
        expect(respuesta.body.title).toBe(nuevaPublicacion.title);
        expect(respuesta.body.author_id).toBe(nuevaPublicacion.author_id);

        // Eliminar la publicación creada después de la prueba
        const eliminacion = await request(app)
            .delete(`/posts/${respuesta.body.id}`);

        expect(eliminacion.status).toBe(204);
    });

    // Comprobar que no se puede crear una publicación sin título
    test("POST /posts debe devolver 400 si falta el título", async () => {
        const nuevaPublicacion = {
            content: "Contenido de prueba",
            author_id: 1,
            published: false
        };

        const respuesta = await request(app)
            .post("/posts")
            .send(nuevaPublicacion);

        expect(respuesta.status).toBe(400);
        expect(respuesta.body.message).toBe(
            "El título, contenido y un ID de autor válido son obligatorios"
        );
    });

    // Comprobar que no se puede crear una publicación con un autor inexistente
    test("POST /posts debe devolver 400 si el autor no existe", async () => {
        const nuevaPublicacion = {
            title: "Publicación de prueba",
            content: "Contenido de prueba",
            author_id: 999999,
            published: false
        };

        const respuesta = await request(app)
            .post("/posts")
            .send(nuevaPublicacion);

        expect(respuesta.status).toBe(400);
        expect(respuesta.body.message).toBe("El autor indicado no existe");
    });

    // Comprobar que se puede eliminar una publicación
    test("DELETE /posts/:id debe eliminar una publicación correctamente", async () => {

        // Crear una publicación para eliminarla
        const nuevaPublicacion = {
            title: "Publicación para eliminar",
            content: "Esta publicación se eliminará durante la prueba",
            author_id: 1,
            published: false
        };

        const creacion = await request(app)
            .post("/posts")
            .send(nuevaPublicacion);

        expect(creacion.status).toBe(201);

        // Eliminar la publicación creada
        const respuesta = await request(app)
            .delete(`/posts/${creacion.body.id}`);

        expect(respuesta.status).toBe(204);
    });

    // Comprobar que se puede actualizar una publicación
    test("PUT /posts/:id debe actualizar una publicación correctamente", async () => {

        // Crear una publicación temporal
        const nuevaPublicacion = {
            title: "Publicación original",
            content: "Contenido original",
            author_id: 1,
            published: false
        };

        const creacion = await request(app)
            .post("/posts")
            .send(nuevaPublicacion);

        expect(creacion.status).toBe(201);

        // Actualizar la publicación creada
        const respuesta = await request(app)
            .put(`/posts/${creacion.body.id}`)
            .send({
                title: "Publicación actualizada",
                content: "Contenido actualizado",
                author_id: 1,
                published: true
            });

        expect(respuesta.status).toBe(200);
        expect(respuesta.body.title).toBe("Publicación actualizada");

        // Eliminar la publicación temporal
        const eliminacion = await request(app)
            .delete(`/posts/${creacion.body.id}`);

        expect(eliminacion.status).toBe(204);
    });

    // Cerrar la conexión con PostgreSQL al terminar las pruebas
    afterAll(async () => {
        await pool.end();
    });

});
