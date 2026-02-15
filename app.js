// app.js
const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const authRoutes = require('./src/routes/authRoutes');

// Configuración de EJS (Motor de plantillas)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// Archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para leer formularios
app.use(express.urlencoded({ extended: false }));

// Usar rutas
app.use('/', authRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor listo en http://localhost:${PORT}/login`);
});