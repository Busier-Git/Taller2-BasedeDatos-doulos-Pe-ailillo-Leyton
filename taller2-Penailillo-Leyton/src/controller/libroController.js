const LibroModel = require('../models/libroModel');

const LibroController = {
    crear: async (req, res) => {
        try {
            const { nombre, genero, autor, fecha_recepcion, cantidad_copias, edad_sugerida, editorial, precio, estado } = req.body;
            if (!nombre || !genero || !autor || !precio)
                return res.status(400).json({ mensaje: "Faltan campos obligatorios para registrar el libro." });
            await LibroModel.crear(nombre, genero, autor, fecha_recepcion, cantidad_copias, edad_sugerida, editorial, precio, estado || 1);
            return res.status(201).json({ mensaje: "Libro registrado exitosamente." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al registrar libro." });
        }
    },

    actualizarPrecio: async (req, res) => {
        try {
            const { id } = req.params;
            const { precio } = req.body;
            const libro = await LibroModel.buscarPorId(id);
            if (!libro) return res.status(404).json({ mensaje: "Libro no encontrado." });
            if (precio <= libro.precio)
                return res.status(400).json({ mensaje: "El nuevo precio debe ser mayor al actual." });
            await LibroModel.actualizarPrecio(id, precio);
            return res.status(200).json({ mensaje: "Precio actualizado exitosamente." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al actualizar el precio." });
        }
    },

    listarPorGenero: async (req, res) => {
        try {
            const { genero } = req.params;
            const libros = await LibroModel.listarPorGenero(genero);
            return res.status(200).json(libros);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al filtrar por genero." });
        }
    },

    consultarDisponibilidad: async (req, res) => {
        try {
            const { id } = req.params;
            const disponibles = await LibroModel.contarCopiasDisponibles(id);
            return res.status(200).json({ libroId: id, copiasDisponibles: disponibles });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al consultar disponibilidad." });
        }
    },

    listarDisponibles: async (req, res) => {
        try {
            const libros = await LibroModel.listarDisponibles();
            return res.status(200).json(libros);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al listar libros disponibles." });
        }
    },

    listarRecientes: async (req, res) => {
        try {
            const libros = await LibroModel.listarRecientes();
            return res.status(200).json(libros);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al listar libros recientes." });
        }
    },

    cantidadVendidasAnioActual: async (req, res) => {
        try {
            const resultado = await LibroModel.cantidadVendidasAnioActual();
            return res.status(200).json(resultado);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al obtener cantidad de ventas." });
        }
    },

    top10FiccionS1_2026: async (req, res) => {
        try {
            const libros = await LibroModel.top10FiccionPrimerSemestre2026();
            return res.status(200).json(libros);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al obtener top 10 Ficción." });
        }
    },

    menos10ComediaS2_2025: async (req, res) => {
        try {
            const libros = await LibroModel.menos10ComediaSegundoSemestre2025();
            return res.status(200).json(libros);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al obtener menos prestados Comedia." });
        }
    }
};

module.exports = LibroController;