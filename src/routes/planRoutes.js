// src/routes/planRoutes.js
const express = require('express');
const router = express.Router();
const planController = require('../controllers/planController');

// Ruta para VER la lista de planes
router.get('/planes', planController.listarPlanes);

// Ruta para ENVIAR un nuevo plan (desde el formulario)
router.post('/planes', planController.crearPlan);

// Ruta para BORRAR un plan
router.post('/planes/eliminar', planController.eliminarPlan);

module.exports = router;