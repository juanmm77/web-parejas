// src/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Ruta para VER el formulario
router.get('/login', authController.mostrarLogin);

// Ruta para ENVIAR los datos del formulario
router.post('/login', authController.login);

module.exports = router;