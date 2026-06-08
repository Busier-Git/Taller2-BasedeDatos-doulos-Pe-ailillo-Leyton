const db = require('../database/database');

const TrabajadorlModel = {
    crear: async (bono, contrasenia, correo, estado, nombre, rut, sueldo, Rolid) => {
        const [resultado] = await db.query(
            'INSERT INTO Trabajadorl (bono, contrasenia, correo, estado, nombre, rut, sueldo, Rolid) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [bono, contrasenia, correo, estado, nombre, rut, sueldo, Rolid]
        );
        return resultado;
    },

    buscarPorCorreo: async (correo) => {
        const [filas] = await db.query('SELECT * FROM Trabajadorl WHERE correo = ?', [correo]);
        return filas[0];
    },

    listar: async () => {
        const [filas] = await db.query('SELECT id, rut, nombre, bono, sueldo, estado FROM Trabajadorl');
        return filas;
    },

    obtenerMayorBono: async () => {
        const [filas] = await db.query('SELECT id, rut, nombre, bono FROM Trabajadorl ORDER BY bono DESC LIMIT 1');
        return filas[0];
    },

    actualizarSueldo: async (id, nuevoSueldo) => {
        const [resultado] = await db.query('UPDATE Trabajadorl SET sueldo = ? WHERE id = ?', [nuevoSueldo, id]);
        return resultado;
    }
};

module.exports = TrabajadorlModel;