// src/controllers/authController.js
const Usuario = require('../models/usuario');

const authController = {
    // 1. Mostrar la página
    mostrarLogin: (req, res) => {
        res.render('login');
    },

    // 2. Procesar el formulario de Login
    login: async (req, res) => {
        const { email, password } = req.body; // Captura lo que escribiste en el HTML

        try {
            const usuarioEncontrado = await Usuario.buscarPorEmail(email);

            if (usuarioEncontrado && usuarioEncontrado.password === password) {
            res.render('dashboard', { nombre: usuarioEncontrado.nombre });
            } else {
                // Si algo falla
                res.send('❌ Usuario o contraseña incorrectos.');
            }
        } catch (error) {
            console.error(error);
            res.status(500).send('Error en el servidor');
        }
    }
};

module.exports = authController;