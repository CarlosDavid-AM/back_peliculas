const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/", async(req, res) => {
    try {
        const query = 'SELECT * FROM peliculas';
        const [rows] = await db.query(query);

        res.json({
            success: true,
            data: rows
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error em la comunicación al servidor.',
            error: err.message
        })   
    }
});

router.get("/:id", async(req, res) => {
    try {
        const query = 'SELECT * FROM peliculas WHERE id_pelicula = ?';
        const [rows] = await db.query(query, [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'No encontrado'
            })
        }

        res.json({
            success: true,
            data: rows[0]
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error en la comunicación al servidor.',
            error: err.message
        })   
    }
});


router.post("/", async(req, res) => {
    try {
        const query = 'INSERT INTO peliculas (titulo, duracion, genero, almacenamiento) VALUES (?, ?, ?, ?)';

        const {titulo, duracion, genero, almacenamiento} = req.body;
        
        if (!titulo || titulo == "") {
            return res.status(400).json({
                success: false,
                message: "Se requiere el titulo"
            });
        }

        if (!duracion || duracion == "") {
            return res.status(400).json({
                success: false,
                message: "Se requiere la duracion"
            });
        }

        if (!genero || genero == "") {
            return res.status(400).json({
                success: false,
                message: "Se requiere el genero"
            });
        }

        if (!almacenamiento || almacenamiento == "") {
            return res.status(400).json({
                success: false,
                message: "Se requiere la almacenamiento"
            });
        }

        const values = [
            titulo,
            duracion,
            genero,
            almacenamiento
        ];

        const [result] = await db.query(query, values)
        res.status(201).json({
            success: true,
            message: "Pelicula registrada correctamente",
            id: result.insertId
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error em la comunicación al servidor.',
            error: err.message
        })   
    }
});

router.put("/:id", async(req, res) => {
    try {
        const query =  `UPDATE peliculas SET 
        titulo = ?, 
        duracion = ?, 
        genero = ?, 
        almacenamiento = ?
        WHERE id_pelicula = ?`;

        const [resultPeliculas] = await db.query("SELECT * FROM peliculas WHERE id_pelicula = ?", [req.params.id])

        if (resultPeliculas.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Registro no encontrado"
            })
        }

        const {titulo, duracion, genero, almacenamiento} = req.body;
        
        if (!titulo || titulo == "") {
            return res.status(400).json({
                success: false,
                message: "Se requiere el titulo"
            });
        }

        if (!duracion || duracion == "") {
            return res.status(400).json({
                success: false,
                message: "Se requiere la duracion"
            });
        }

        if (!genero || genero == "") {
            return res.status(400).json({
                success: false,
                message: "Se requiere el genero"
            });
        }

        if (!almacenamiento || almacenamiento == "") {
            return res.status(400).json({
                success: false,
                message: "Se requiere la almacenamiento"
            });
        }

        const values = [
            titulo,
            duracion,
            genero,
            almacenamiento,
            req.params.id
        ];


        const [result] = await db.query(query, values);
        res.json({
            success: true,
            message: 'Actualizado correctamente'
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error em la comunicación al servidor.',
            error: err.message
        })   
    }
});

router.delete("/:id", async(req, res) => {
    try {
        const query = "DELETE FROM peliculas WHERE id_pelicula = ?";
        const [result] = await db.query(query, [req.params.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "No existe la herramienta que desea eliminar."
            })
        }

        res.json({
            success: true,
            message: "Eliminado correctamente"
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Error em la comunicación al servidor.',
            error: err.message
        })   
    }
});

module.exports = router;