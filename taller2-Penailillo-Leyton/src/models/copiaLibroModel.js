const db = require('../database/database');

const CopiaLibroModel = {
    crear: async (codigo_barras, estado, Libroid) => {
        const [resultado] = await db.query(
            'INSERT INTO Copia_libro (codigo_barras, estado, Libroid) VALUES (?, ?, ?)',
            [codigo_barras, estado, Libroid]
        );
        return resultado;
    },

    obtenerPorLibro: async (Libroid) => {
        const [filas] = await db.query('SELECT * FROM Copia_libro WHERE Libroid = ?', [Libroid]);
        return filas;
    },

    deshabilitar: async (id) => {
        const [resultado] = await db.query('UPDATE Copia_libro SET estado = 0 WHERE id = ?', [id]);
        return resultado;
    },

    buscarPorId: async (id) => {
        const [filas] = await db.query('SELECT * FROM Copia_libro WHERE id = ?', [id]);
        return filas[0];
    }
};

module.exports = CopiaLibroModel;