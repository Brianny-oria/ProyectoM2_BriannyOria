
const pool = require("../config/db");

// Obtener todas las publicaciones
const getAllPosts = async () => {
    const resultado = await pool.query("SELECT * FROM posts ORDER BY id ASC");
    return resultado.rows;
};

// Obtener publicaciones de un autor
const getPostsByAuthor = async (authorId) => {
    const resultado = await pool.query(
        "SELECT * FROM posts WHERE author_id = $1",
        [authorId]
    );
    return resultado.rows;
};

// Obtener una publicación por ID
const getPostById = async (id) => {
    const resultado = await pool.query(
        "SELECT * FROM posts WHERE id = $1",
        [id]
    );
    return resultado.rows[0];
};

// Crear una publicación
const createPost = async (title, content, author_id, published) => {
    const resultado = await pool.query(
        "INSERT INTO posts (title, content, author_id, published) VALUES ($1, $2, $3, $4) RETURNING *",
        [title, content, author_id, published || false]
    );
    return resultado.rows[0];
};

// Actualizar una publicación
const updatePost = async (id, title, content, author_id, published) => {
    const resultado = await pool.query(
        "UPDATE posts SET title = $1, content = $2, author_id = $3, published = $4 WHERE id = $5 RETURNING *",
        [title, content, author_id, published, id]
    );
    return resultado.rows[0];
};

// Eliminar una publicación
const deletePost = async (id) => {
    const resultado = await pool.query(
        "DELETE FROM posts WHERE id = $1 RETURNING *",
        [id]
    );
    return resultado.rows[0];
};

module.exports = {
    getAllPosts,
    getPostsByAuthor,
    getPostById,
    createPost,
    updatePost,
    deletePost
};
