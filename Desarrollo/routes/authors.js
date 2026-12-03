
const express = require("express");
const router = express.Router();
const authorsService = require("../services/authorsService");

// Obtener todos los autores
router.get("/", async (req, res) => {
    try {
        const authors = await authorsService.getAllAuthors();
        res.json(authors);
    } catch (error) {
        console.error("Error al obtener autores:", error);
        res.status(500).json({
            message: "Error al obtener los autores"
        });
    }
});

// Obtener un autor por ID
router.get("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id) || id <= 0) {
            return res.status(400).json({
                message: "El ID debe ser un número positivo"
            });
        }

        const author = await authorsService.getAuthorById(id);

        if (!author) {
            return res.status(404).json({
                message: "Autor no encontrado"
            });
        }

        res.json(author);
    } catch (error) {
        console.error("Error al obtener autor:", error);
        res.status(500).json({
            message: "Error al obtener el autor"
        });
    }
});

// Crear un autor
router.post("/", async (req, res) => {
    try {
        const { name, email, bio } = req.body;

        // Validar campos obligatorios
        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim()
        ) {
            return res.status(400).json({
                message: "El nombre y el email son obligatorios"
            });
        }

        // Crear el autor
        const author = await authorsService.createAuthor(
            name.trim(),
            email.trim(),
            bio
        );

        res.status(201).json(author);

    } catch (error) {
        console.error("Error al crear autor:", error);

        // Comprobar si el email ya existe
        if (error.code === "23505") {
            return res.status(409).json({
                message: "El email ya está registrado"
            });
        }

        res.status(500).json({
            message: "Error al crear el autor"
        });
    }
});

// Actualizar un autor
router.put("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id) || id <= 0) {
            return res.status(400).json({
                message: "El ID debe ser un número positivo"
            });
        }

        const { name, email, bio } = req.body;

        // Validar campos obligatorios
        if (
            typeof name !== "string" ||
            !name.trim() ||
            typeof email !== "string" ||
            !email.trim()
        ) {
            return res.status(400).json({
                message: "El nombre y el email son obligatorios"
            });
        }

        const author = await authorsService.updateAuthor(
            id,
            name.trim(),
            email.trim(),
            bio
        );

        if (!author) {
            return res.status(404).json({
                message: "Autor no encontrado"
            });
        }

        res.json(author);

    } catch (error) {
        console.error("Error al actualizar autor:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                message: "El email ya está registrado"
            });
        }

        res.status(500).json({
            message: "Error al actualizar el autor"
        });
    }
});

// Eliminar un autor
router.delete("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id) || id <= 0) {
            return res.status(400).json({
                message: "El ID debe ser un número positivo"
            });
        }

        const author = await authorsService.deleteAuthor(id);

        if (!author) {
            return res.status(404).json({
                message: "Autor no encontrado"
            });
        }

        res.status(204).send();

    } catch (error) {
        console.error("Error al eliminar autor:", error);
        res.status(500).json({
            message: "Error al eliminar el autor"
        });
    }
});

module.exports = router;
