// src/controllers/planController.js
const Plan = require('../models/Plan'); 

const planController = {
    // 1. FUNCIÓN PARA MOSTRAR LA PÁGINA (READ)
    listarPlanes: async (req, res) => {
        // SEGURIDAD: Verificamos si existe un usuarioId en la sesión
        if (!req.session.usuarioId) {
            return res.redirect('/login'); // Si no está logueado, fuera de aquí
        }

        try {
            const planes = await Plan.obtenerTodos();
            
            // Pasamos también el nombre del usuario de la sesión a la vista
            // por si quieres decir "Planes de <%= nombre %>"
            res.render('planes', { 
                listaPlanes: planes,
                nombreUsuario: req.session.nombre 
            });
        } catch (error) {
            console.error("Error al listar planes:", error);
            res.status(500).send("Error al obtener los planes");
        }
    },

    // 2. FUNCIÓN PARA GUARDAR UN NUEVO PLAN (CREATE)
    crearPlan: async (req, res) => {
        const { titulo, descripcion } = req.body;
        
        // --- CAMBIO CLAVE ---
        // Obtenemos el ID directamente de la sesión (quien está logueado ahora)
        const usuario_id = req.session.usuarioId; 

        // Verificamos que el usuario exista en la sesión antes de intentar crear
        if (!usuario_id) {
            return res.redirect('/login');
        }

        try {
            // Ahora guardamos el plan con el ID real del autor
            await Plan.crear(titulo, descripcion, usuario_id);
            
            res.redirect('/planes');
        } catch (error) {
            console.error("Error al crear plan:", error);
            res.status(500).send("Error al guardar el plan");
        }
    },

    // 3. FUNCIÓN PARA ELIMINAR (DELETE)
    eliminarPlan: async (req, res) => {
        const { id } = req.body;

        // También protegemos la acción de eliminar
        if (!req.session.usuarioId) {
            return res.redirect('/login');
        }

        try {
            await Plan.eliminar(id);
            res.redirect('/planes');
        } catch (error) {
            console.error("Error al eliminar plan:", error);
            res.status(500).send("Error al borrar el plan");
        }
    }
};

module.exports = planController;