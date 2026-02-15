// src/models/Usuario.js
const db = require('../config/db');

class Usuario {
    constructor(id, nombre, email, password) {
        this.id = id;
        this.nombre = nombre;
        this.email = email;
        this.password = password;
    }

    // Método para guardar un usuario en la BDD (CREATE)
    static async crear(nombre, email, password) {
        const query = 'INSERT INTO usuarios (nombre, email, password) VALUES ($1, $2, $3) RETURNING *';
        const values = [nombre, email, password];
        
        const { rows } = await db.query(query, values);
        const u = rows[0];
        // Retornamos una nueva instancia de la clase Usuario
        return new Usuario(u.id, u.nombre, u.email, u.password);
    }

    // Método para buscar un usuario (READ)
    static async buscarPorEmail(email) {
        const query = 'SELECT * FROM usuarios WHERE email = $1';
        const { rows } = await db.query(query, [email]);
        
        if (rows.length > 0) {
            const u = rows[0];
            return new Usuario(u.id, u.nombre, u.email, u.password);
        }
        return null;
    }
}

module.exports = Usuario;