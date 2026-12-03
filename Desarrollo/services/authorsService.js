
const pool = require("../config/db");

// Obtener todos los autores
const getAllAuthors = async () => {
    const resultado = await pool.query("SELECT * FROM authors ORDER BY id ASC");
    return resultado.rows;
};

// Obtener un autor por ID
const getAuthorById = async (id) => {
    const resultado = await pool.query(
        "SELECT * FROM authors WHERE id = $1",
        [id]
    );
    return resultado.rows[0];
};

// Crear un autor
const createAuthor = async (name, email, bio) => {
    const resultado = await pool.query(
        "INSERT INTO authors (name, email, bio) VALUES ($1, $2, $3) RETURNING *",
        [name, email, bio]
    );
    return resultado.rows[0];
};

// Actualizar un autor
const updateAuthor = async (id, name, email, bio) => {
    const resultado = await pool.query(
        "UPDATE authors SET name = $1, email = $2, bio = $3 WHERE id = $4 RETURNING *",
        [name, email, bio, id]
    );
    return resultado.rows[0];
};

// Eliminar un autor
const deleteAuthor = async (id) => {
    const resultado = await pool.query(
        "DELETE FROM authors WHERE id = $1 RETURNING *",
        [id]
    );
    return resultado.rows[0];
};

module.exports = {
    getAllAuthors,
    getAuthorById,
    createAuthor,
    updateAuthor,
    deleteAuthor
};
