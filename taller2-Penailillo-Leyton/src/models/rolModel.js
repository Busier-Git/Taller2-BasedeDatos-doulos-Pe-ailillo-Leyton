const db = require('../database/database');

const RolModel = {
    crear: async (nombre) => {
        const [resultado] = await db.query('INSERT INTO Rol (nombre) VALUES (?)', [nombre]);
        return resultado;
    },
    listar: async () => {
        const [filas] = await db.query('SELECT * FROM Rol');
        return filas;
    }
};

module.exports = RolModel;