const db = require('../database/database');

const LibroModel = {
    crear: async (nombre, genero, autor, fecha_recepcion, cantidad_copias, edad_sugerida, editorial, precio, estado) => {
        const [resultado] = await db.query(
            `INSERT INTO Libro (Nombre, Genero, Autor, fecha_recepcion, cantidad_copias, edad_sugerida, editorial, precio, estado)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [nombre, genero, autor, fecha_recepcion, cantidad_copias, edad_sugerida, editorial, precio, estado]
        );
        return resultado;
    },

    buscarPorId: async (id) => {
        const [filas] = await db.query('SELECT * FROM Libro WHERE id = ?', [id]);
        return filas[0];
    },

    actualizarPrecio: async (id, nuevoPrecio) => {
        const [resultado] = await db.query('UPDATE Libro SET precio = ? WHERE id = ?', [nuevoPrecio, id]);
        return resultado;
    },

    listarPorGenero: async (genero) => {
        const [filas] = await db.query('SELECT * FROM Libro WHERE Genero = ?', [genero]);
        return filas;
    },

    contarCopiasDisponibles: async (libroId) => {
        const [filas] = await db.query(
            'SELECT COUNT(*) AS disponibles FROM Copia_libro WHERE Libroid = ? AND estado = 1',
            [libroId]
        );
        return filas[0].disponibles;
    },

    listarDisponibles: async () => {
        const [filas] = await db.query('SELECT * FROM Libro WHERE estado = 1');
        return filas;
    },

    listarRecientes: async () => {
        const [filas] = await db.query(`
            SELECT DISTINCT l.id, l.Nombre, l.Genero, l.Autor, l.precio, l.estado
            FROM Libro l
            INNER JOIN Copia_libro cl ON l.id = cl.Libroid
            INNER JOIN transaccion t ON cl.id = t.Copia_libroid
            WHERE YEARWEEK(t.Fecha, 1) = YEARWEEK(CURDATE(), 1)
        `);
        return filas;
    },

    cantidadVendidasAnioActual: async () => {
        const [filas] = await db.query(`
            SELECT COUNT(*) AS total_vendidos
            FROM transaccion
            WHERE es_venta = 1 AND YEAR(Fecha) = YEAR(CURDATE())
        `);
        return filas[0];
    },

    top10FiccionPrimerSemestre2026: async () => {
        const [filas] = await db.query(`
            SELECT l.id, l.Nombre, l.Autor, l.Genero, COUNT(t.id_transaccion) AS total_ventas
            FROM Libro l
            INNER JOIN Copia_libro cl ON l.id = cl.Libroid
            INNER JOIN transaccion t ON cl.id = t.Copia_libroid
            WHERE l.Genero = 'Ficción'
              AND t.es_venta = 1
              AND t.semestre = 1
              AND YEAR(t.Fecha) = 2026
            GROUP BY l.id, l.Nombre, l.Autor, l.Genero
            ORDER BY total_ventas DESC
            LIMIT 10
        `);
        return filas;
    },

    menos10ComediaSegundoSemestre2025: async () => {
        const [filas] = await db.query(`
            SELECT l.id, l.Nombre, l.Autor, l.Genero, COUNT(t.id_transaccion) AS total_prestamos
            FROM Libro l
            INNER JOIN Copia_libro cl ON l.id = cl.Libroid
            INNER JOIN transaccion t ON cl.id = t.Copia_libroid
            WHERE l.Genero = 'Comedia'
              AND t.es_prestamo = 1
              AND t.semestre = 2
              AND YEAR(t.Fecha) = 2025
            GROUP BY l.id, l.Nombre, l.Autor, l.Genero
            ORDER BY total_prestamos ASC
            LIMIT 10
        `);
        return filas;
    }
};

module.exports = LibroModel;