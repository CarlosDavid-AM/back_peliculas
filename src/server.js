const express = require("express");
const cors = require("cors")
require("dotenv").config()

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/peliculas', require('./routes/peliculas'))

// Inicar nuestro servidor
app.listen(PORT, () => {
    console.log(`Servidor iniciando en http://localhost:${PORT}`);    
})