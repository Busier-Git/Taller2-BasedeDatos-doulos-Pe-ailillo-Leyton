const db = require('../database/database');

const UsuarioModel = {
    crear: async (rut, nombre, edad, direccion, estado) => {
        const [resultado] = await db.query(
            'INSERT INTO Usuario (rut, nombre, edad, direccion, estado) VALUES (?, ?, ?, ?, ?)',
            [rut, nombre, edad, direccion, estado]
        );
        return resultado;
    },

    buscarPorRut: async (rut) => {
        const [filas] = await db.query('SELECT * FROM Usuario WHERE rut = ?', [rut]);
        return filas[0];
    },

    buscarPorId: async (id) => {
        const [filas] = await db.query('SELECT * FROM Usuario WHERE id = ?', [id]);
        return filas[0];
    },

    desactivar: async (id) => {
        const [resultado] = await db.query('UPDATE Usuario SET estado = 0 WHERE id = ?', [id]);
        return resultado;
    },

    listarActivos: async () => {
        const [filas] = await db.query('SELECT id, rut, nombre, edad, estado FROM Usuario WHERE estado = 1');
        return filas;
    },

    listarTodos: async () => {
        const [filas] = await db.query('SELECT id, rut, nombre, edad, direccion, estado FROM Usuario');
        return filas;
    },

    listarConTransacciones: async () => {
        const [filas] = await db.query(`
            SELECT DISTINCT u.id, u.rut, u.nombre, u.edad, u.estado
            FROM Usuario u
            INNER JOIN transaccion t ON u.id = t.Usuarioid
        `);
        return filas;
    },

    listarUsuariosYBibliotecarias: async () => {
        const [filas] = await db.query(`
            SELECT 'usuario' AS tipo, id, rut, nombre, estado FROM Usuario
            UNION ALL
            SELECT 'bibliotecaria' AS tipo, id, rut, nombre, estado FROM Trabajadorl
        `);
        return filas;
    }
};

module.exports = UsuarioModel;