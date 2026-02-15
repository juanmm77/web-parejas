// src/controllers/authController.js
const Usuario = require('../models/Usuario'); // Recuerda usar la U mayúscula si así nombraste el archivo

const authController = {
    // 1. Mostrar la página de login
    mostrarLogin: (req, res) => {
        res.render('login');
    },

    // 2. Procesar el formulario de Login
    login: async (req, res) => {
        const { email, password } = req.body; // Captura los datos del formulario

        try {
            // Buscamos si el usuario existe en la base de datos
            const usuarioEncontrado = await Usuario.buscarPorEmail(email);

            // Verificamos si existe el usuario y si la contraseña coincide
            if (usuarioEncontrado && usuarioEncontrado.password === password) {
                
                // --- INICIO DE SESIÓN ---
                // Guardamos el ID y el Nombre en la sesión del servidor
                // 'req.session' es un objeto que persiste mientras el navegador esté abierto
                req.session.usuarioId = usuarioEncontrado.id;
                req.session.nombre = usuarioEncontrado.nombre;

                // Una vez guardada la sesión, redirigimos al Dashboard
                // IMPORTANTE: Usamos redirect para que la URL cambie en el navegador
                return res.redirect('/dashboard'); 
                
            } else {
                // Si el usuario no existe o la clave es mal, avisamos
                return res.send('❌ Usuario o contraseña incorrectos.');
            }
        } catch (error) {
            // Si ocurre un error técnico (ej: se cae la BDD), lo mostramos en consola
            console.error("Error en el proceso de login:", error);
            return res.status(500).send('Error en el servidor');
        }
    },

    // 3. Función para cerrar sesión (Opcional pero recomendada)
    logout: (req, res) => {
        // Destruimos la sesión para que nadie más pueda entrar sin loguearse
        req.session.destroy(() => {
            res.redirect('/login');
        });
    }
};

module.exports = authController;