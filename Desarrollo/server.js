const app = require("./app");
const pool = require("./config/db");

const PORT = process.env.PORT || 3000;

// Comprobar conexión con PostgreSQL
pool.query("SELECT NOW()", (error, resultado) => {
    if (error) {
        console.log("Error al conectar con PostgreSQL:", error);
    } else {
        console.log("Conexión exitosa con PostgreSQL");
        console.log(resultado.rows[0]);
    }
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});