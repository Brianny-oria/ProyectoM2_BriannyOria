
-- Insertar autores de ejemplo
INSERT INTO authors (name, email, bio) VALUES
('Ana García', 'ana@example.com', 'Desarrolladora full-stack apasionada por Node.js'),
('Carlos Ruiz', 'carlos@example.com', 'Escritor técnico especializado en bases de datos'),
('María López', 'maria@example.com', 'Ingeniera de software con foco en APIs REST');

-- Insertar publicaciones de ejemplo
INSERT INTO posts (title, content, author_id, published) VALUES
('Introducción a Node.js', 'Node.js es un entorno de ejecución de JavaScript.', 1, true),
('PostgreSQL vs MySQL', 'Ambas bases de datos tienen ventajas y diferencias.', 2, true),
('APIs RESTful', 'REST es un estilo arquitectónico para diseñar servicios web.', 1, true),
('Manejo de errores en Express', 'El manejo de errores es importante en las aplicaciones.', 3, false),
('Async/Await explicado', 'Async y await permiten trabajar con operaciones asíncronas.', 1, false);
