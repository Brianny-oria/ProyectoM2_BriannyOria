
const request = require("supertest");
const app = require("../app");
const pool = require("../config/db");

describe("Pruebas de autores", () => {

    // Comprobar que se pueden obtener todos los autores
    test("GET /authors debe devolver una lista de autores", async () => {
        const respuesta = await request(app).get("/authors");

        expect(respuesta.status).toBe(200);
        expect(Array.isArray(respuesta.body)).toBe(true);
    });

    // Comprobar que devuelve 404 cuando el autor no existe
    test("GET /authors/:id debe devolver 404 si el autor no existe", async () => {
        const respuesta = await request(app).get("/authors/999999");

        expect(respuesta.status).toBe(404);
        expect(respuesta.body.message).toBe("Autor no encontrado");
    });

    // Comprobar que devuelve 400 cuando el ID no es válido
    test("GET /authors/:id debe devolver 400 si el ID no es válido", async () => {
        const respuesta = await request(app).get("/authors/abc");

        expect(respuesta.status).toBe(400);
        expect(respuesta.body.message).toBe("El ID debe ser un número positivo");
    });

    // Comprobar que se puede crear un autor
    test("POST /authors debe crear un autor correctamente", async () => {
        const nuevoAutor = {
            name: "Autor de prueba",
            email: `autor.prueba.${Date.now()}@example.com`,
            bio: "Autor creado mediante una prueba automatizada"
        };

        const respuesta = await request(app)
            .post("/authors")
            .send(nuevoAutor);

        expect(respuesta.status).toBe(201);
        expect(respuesta.body.name).toBe(nuevoAutor.name);
        expect(respuesta.body.email).toBe(nuevoAutor.email);

        // Eliminar el autor creado después de la prueba
        const eliminacion = await request(app)
            .delete(`/authors/${respuesta.body.id}`);

        expect(eliminacion.status).toBe(204);
    });

    // Comprobar que no se puede registrar un email duplicado
    test("POST /authors debe devolver 409 si el email ya existe", async () => {
        const nuevoAutor = {
            name: "Otro autor",
            email: "ana@example.com",
            bio: "Prueba de correo duplicado"
        };

        const respuesta = await request(app)
            .post("/authors")
            .send(nuevoAutor);

        expect(respuesta.status).toBe(409);
        expect(respuesta.body.message).toBe("El email ya está registrado");
    });

    // Comprobar que se puede actualizar un autor
    test("PUT /authors/:id debe actualizar un autor correctamente", async () => {

        // Crear un autor temporal
        const nuevoAutor = {
            name: "Autor original",
            email: `autor.actualizar.${Date.now()}@example.com`,
            bio: "Biografía original"
        };

        const creacion = await request(app)
            .post("/authors")
            .send(nuevoAutor);

        expect(creacion.status).toBe(201);

        // Actualizar el autor creado
        const respuesta = await request(app)
            .put(`/authors/${creacion.body.id}`)
            .send({
                name: "Autor actualizado",
                email: nuevoAutor.email,
                bio: "Biografía actualizada"
            });

        expect(respuesta.status).toBe(200);
        expect(respuesta.body.name).toBe("Autor actualizado");

        // Eliminar el autor temporal
        const eliminacion = await request(app)
            .delete(`/authors/${creacion.body.id}`);

        expect(eliminacion.status).toBe(204);
    });

    // Cerrar la conexión con PostgreSQL al terminar las pruebas
    afterAll(async () => {
        await pool.end();
    });

});
