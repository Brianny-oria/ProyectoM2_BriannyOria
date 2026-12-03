
const express = require("express");
const router = express.Router();
const postsService = require("../services/postsService");

// Obtener todas las publicaciones
router.get("/", async (req, res) => {
    try {
        const posts = await postsService.getAllPosts();
        res.json(posts);
    } catch (error) {
        console.error("Error al obtener publicaciones:", error);
        res.status(500).json({
            message: "Error al obtener las publicaciones"
        });
    }
});

// Obtener publicaciones de un autor
router.get("/author/:authorId", async (req, res) => {
    try {
        const authorId = parseInt(req.params.authorId);

        if (isNaN(authorId) || authorId <= 0) {
            return res.status(400).json({
                message: "El ID del autor debe ser un número positivo"
            });
        }

        const posts = await postsService.getPostsByAuthor(authorId);
        res.json(posts);

    } catch (error) {
        console.error("Error al obtener publicaciones del autor:", error);
        res.status(500).json({
            message: "Error al obtener las publicaciones del autor"
        });
    }
});

// Obtener una publicación por ID
router.get("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id) || id <= 0) {
            return res.status(400).json({
                message: "El ID debe ser un número positivo"
            });
        }

        const post = await postsService.getPostById(id);

        if (!post) {
            return res.status(404).json({
                message: "Publicación no encontrada"
            });
        }

        res.json(post);

    } catch (error) {
        console.error("Error al obtener publicación:", error);
        res.status(500).json({
            message: "Error al obtener la publicación"
        });
    }
});

// Crear una publicación
router.post("/", async (req, res) => {
    try {
        const { title, content, author_id, published } = req.body;

        // Validar campos obligatorios
        if (
            typeof title !== "string" ||
            !title.trim() ||
            typeof content !== "string" ||
            !content.trim() ||
            !Number.isInteger(author_id) ||
            author_id <= 0
        ) {
            return res.status(400).json({
                message: "El título, contenido y un ID de autor válido son obligatorios"
            });
        }

        const post = await postsService.createPost(
            title.trim(),
            content.trim(),
            author_id,
            published
        );

        res.status(201).json(post);

    } catch (error) {
        console.error("Error al crear publicación:", error);

        if (error.code === "23503") {
            return res.status(400).json({
                message: "El autor indicado no existe"
            });
        }

        res.status(500).json({
            message: "Error al crear la publicación"
        });
    }
});

// Actualizar una publicación
router.put("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id) || id <= 0) {
            return res.status(400).json({
                message: "El ID debe ser un número positivo"
            });
        }

        const { title, content, author_id, published } = req.body;

        // Validar campos obligatorios
        if (
            typeof title !== "string" ||
            !title.trim() ||
            typeof content !== "string" ||
            !content.trim() ||
            !Number.isInteger(author_id) ||
            author_id <= 0
        ) {
            return res.status(400).json({
                message: "El título, contenido y un ID de autor válido son obligatorios"
            });
        }

        const post = await postsService.updatePost(
            id,
            title.trim(),
            content.trim(),
            author_id,
            published
        );

        if (!post) {
            return res.status(404).json({
                message: "Publicación no encontrada"
            });
        }

        res.json(post);

    } catch (error) {
        console.error("Error al actualizar publicación:", error);

        if (error.code === "23503") {
            return res.status(400).json({
                message: "El autor indicado no existe"
            });
        }

        res.status(500).json({
            message: "Error al actualizar la publicación"
        });
    }
});

// Eliminar una publicación
router.delete("/:id", async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id) || id <= 0) {
            return res.status(400).json({
                message: "El ID debe ser un número positivo"
            });
        }

        const post = await postsService.deletePost(id);

        if (!post) {
            return res.status(404).json({
                message: "Publicación no encontrada"
            });
        }

        res.status(204).send();

    } catch (error) {
        console.error("Error al eliminar publicación:", error);
        res.status(500).json({
            message: "Error al eliminar la publicación"
        });
    }
});

module.exports = router;
