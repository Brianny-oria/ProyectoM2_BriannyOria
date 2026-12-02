const express = require("express");
const app = express();


// Importar las rutas
const authorsRoutes = require("./routes/authors");
const postsRoutes = require("./routes/posts");


// Permitir recibir datos en formato JSON
app.use(express.json());


// Registrar las rutas
app.use("/authors", authorsRoutes);
app.use("/posts", postsRoutes);


// Ruta principal
app.get("/", (req, res) => {
    res.json({ message: "Hello World" });
});


// Manejar rutas que no existen
app.use((req, res, next) => {
    res.status(404).json({
        message: "Ruta no encontrada"
    });
});


// Manejo global de errores
app.use((error, req, res, next) => {
    console.error("Error general del servidor:", error);

    res.status(500).json({
        message: "Error interno del servidor"
    });
});

module.exports = app;