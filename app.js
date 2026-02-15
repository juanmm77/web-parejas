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

// app.js
const session = require('express-session'); // 1. Importar la librería

// ... después de los middlewares de body-parser ...

// 2. Configuración de la sesión
app.use(session({
    secret: 'mi_clave_secreta_super_segura', // Una frase para encriptar la sesión
    resave: false,                          // No guarda la sesión si no hubo cambios
    saveUninitialized: false,              // No crea sesiones vacías
    cookie: { secure: false }               // 'false' porque estamos en localhost (sin HTTPS)
}));

// Usar rutas
app.use('/', authRoutes);
const planRoutes = require('./src/routes/planRoutes');
app.use('/', planRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor listo en http://localhost:${PORT}/login`);
});

