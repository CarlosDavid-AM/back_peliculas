CREATE DATABASE db_movies;

USE db_movies;

CREATE TABLE peliculas
(
    id_pelicula        INT AUTO_INCREMENT PRIMARY KEY,
    titulo            VARCHAR(50)  NOT NULL,
    duracion          SMALLINT NOT NULL,
    genero            ENUM('animado', 'drama', 'comedia', 'accion', 'terror') NOT NULL DEFAULT 'animado',
    almacenamiento    CHAR(4) NOT NULL
)ENGINE = INNODB;

INSERT INTO peliculas
(titulo, duracion, genero, almacenamiento) VALUES
('Pelicula 1', '10', 'drama', '3'),
('Pelicula 2', '20', 'animado', '1');


SELECT * FROM peliculas;