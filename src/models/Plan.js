// src/models/Plan.js
const db = require('../config/db'); // Importamos la conexión a PostgreSQL

class Plan {
    // El constructor define qué datos tiene un "Plan" en nuestra app
    constructor(id, titulo, descripcion, completado, usuario_id, creadoPor) {
        this.id = id;
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.completado = completado;
        this.usuario_id = usuario_id;
        this.creadoPor = creadoPor;
    }

    // MÉTODO: Obtener todos los planes (READ del CRUD)
    // Es 'static' porque no necesitamos un plan específico para pedir la lista de todos
    static async obtenerTodos() {
        // Consulta SQL para traer los planes ordenados por ID
        const query = 'SELECT p.*, u.nombre as creador FROM planes p INNER JOIN usuarios u ON p.usuario_id = u.id ORDER BY p.id DESC';
        const { rows } = await db.query(query);
        
        // Convertimos cada fila de la base de datos en un Objeto de la clase Plan
        return rows.map(row => new Plan(
            row.id, 
            row.titulo, 
            row.descripcion, 
            row.completado, 
            row.usuario_id, 
            row.creador
        ));
    }

    // MÉTODO: Guardar un nuevo plan (CREATE del CRUD)
    static async crear(titulo, descripcion, usuario_id) {
        // Usamos $1, $2, $3 por seguridad (evita inyecciones SQL)
        const query = 'INSERT INTO planes (titulo, descripcion, usuario_id) VALUES ($1, $2, $3) RETURNING *';
        const values = [titulo, descripcion, usuario_id];
        
        const { rows } = await db.query(query, values);
        // Retornamos el nuevo plan creado
        return new Plan(rows[0].id, rows[0].titulo, rows[0].descripcion, rows[0].completado, rows[0].usuario_id);
    }

    // MÉTODO: Eliminar un plan (DELETE del CRUD)
    static async eliminar(id) {
        const query = 'DELETE FROM planes WHERE id = $1';
        await db.query(query, [id]);
        return true; // Indicamos que se borró correctamente
    }
}

// Exportamos la clase para que el Controlador pueda usarla
module.exports = Plan;