// src/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Ruta para VER el formulario
router.get('/login', authController.mostrarLogin);

// Ruta para ENVIAR los datos del formulario
router.post('/login', authController.login);

router.get('/dashboard', (req, res) => {
    // Si hay sesión, mostramos el dashboard, si no, al login
    if (req.session.usuarioId) {
        res.render('dashboard', { nombre: req.session.nombre });
    } else {
        res.redirect('/login');
    }
});

module.exports = router;