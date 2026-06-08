const db = require('../database/database');

const TransaccionModel = {
    registrar: async (datos) => {
        const connection = await db.getConnection();
        try {
            await connection.beginTransaction();

            await connection.query(
                `INSERT INTO transaccion (Trabajadorlid, Usuarioid, Fecha, semestre, precio_total, Copia_libroid, es_venta, es_prestamo)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [datos.Trabajadorlid, datos.Usuarioid, datos.Fecha, datos.semestre,
                 datos.precioFinal, datos.Copia_libroid, datos.es_venta, datos.es_prestamo]
            );

            await connection.query(
                'UPDATE Copia_libro SET estado = 0 WHERE id = ?',
                [datos.Copia_libroid]
            );

            await connection.query(
                'UPDATE Trabajadorl SET bono = bono + ? WHERE id = ?',
                [datos.incrementoBono, datos.Trabajadorlid]
            );

            await connection.commit();
            return { exito: true };
        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    listarHistorial: async () => {
        const [filas] = await db.query(`
            SELECT t.id_transaccion, t.Trabajadorlid, t.Usuarioid,
                   DATE_FORMAT(t.Fecha, '%Y-%m-%d') AS Fecha,
                   t.semestre, t.precio_total, t.Copia_libroid, t.es_venta, t.es_prestamo
            FROM transaccion t
        `);
        return filas;
    },

    listarPorSemestre: async (semestreNum) => {
        const [filas] = await db.query(`
            SELECT id_transaccion, Trabajadorlid, Usuarioid,
                   DATE_FORMAT(Fecha, '%Y-%m-%d') AS Fecha,
                   semestre, precio_total, Copia_libroid, es_venta, es_prestamo
            FROM transaccion WHERE semestre = ?
        `, [semestreNum]);
        return filas;
    },

    obtenerPorUsuarioYFecha: async (usuarioId, fecha) => {
        const [filas] = await db.query(`
            SELECT t.id_transaccion, t.Trabajadorlid, t.Usuarioid,
                   DATE_FORMAT(t.Fecha, '%Y-%m-%d') AS Fecha,
                   t.semestre, t.precio_total, t.Copia_libroid, t.es_venta, t.es_prestamo,
                   l.Nombre AS nombre_libro, l.Genero, l.Autor
            FROM transaccion t
            INNER JOIN Copia_libro cl ON t.Copia_libroid = cl.id
            INNER JOIN Libro l ON cl.Libroid = l.id
            WHERE t.Usuarioid = ? AND DATE(t.Fecha) = ?
        `, [usuarioId, fecha]);
        return filas;
    }
};

module.exports = TransaccionModel;