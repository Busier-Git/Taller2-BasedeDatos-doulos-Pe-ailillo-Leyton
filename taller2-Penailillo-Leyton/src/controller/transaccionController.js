const TransaccionModel = require('../models/transaccionModel');
const UsuarioModel = require('../models/usuarioModel');
const db = require('../database/database');

const TransaccionController = {
    crear: async (req, res) => {
        try {
            const { Usuarioid, Fecha, Copia_libroid, es_venta, es_prestamo, libroid } = req.body;
            const Trabajadorlid = req.usuario.id;

            if (!Usuarioid || !Fecha || !libroid || !Copia_libroid)
                return res.status(400).json({ mensaje: "Faltan campos obligatorios para la transacción." });

            // Obtener usuario con su edad desde la BD
            const usuario = await UsuarioModel.buscarPorId(Usuarioid);
            if (!usuario) return res.status(404).json({ mensaje: "Usuario no encontrado." });
            if (usuario.estado === 0) return res.status(400).json({ mensaje: "El usuario está desactivado." });

            const [libros] = await db.query('SELECT * FROM Libro WHERE id = ?', [libroid]);
            if (libros.length === 0) return res.status(404).json({ mensaje: "Libro no encontrado." });

            const libroBD = libros[0];
            const edadMinima = Number(libroBD.edad_sugerida);
            const edadUsuario = Number(usuario.edad);
            const precioBase = Number(libroBD.precio);

            if (edadUsuario < edadMinima)
                return res.status(400).json({ mensaje: `El usuario no cumple la edad mínima requerida (${edadMinima} años) para este libro.` });

            const fechaEvaluar = new Date(Fecha);
            const mes = fechaEvaluar.getMonth() + 1;
            const semestre = mes <= 6 ? 1 : 2;
            const diaSemana = fechaEvaluar.getDay();
            const esFinDeSemana = (diaSemana === 0 || diaSemana === 6);

            let precioFinal = 0;
            let incrementoBono = 0;

            if (es_venta === 1) {
                precioFinal = Math.round(precioBase * 1.19);
                incrementoBono = precioBase * 0.3 + (esFinDeSemana ? 650 : 500);
            } else if (es_prestamo === 1) {
                precioFinal = 0;
                incrementoBono = precioBase * 0.1 + (esFinDeSemana ? 250 : 100);
            } else {
                return res.status(400).json({ mensaje: "Debe indicar si es venta (es_venta: 1) o préstamo (es_prestamo: 1)." });
            }

            await TransaccionModel.registrar({
                Trabajadorlid,
                Usuarioid,
                Fecha,
                semestre,
                precioFinal,
                Copia_libroid,
                es_venta: es_venta || 0,
                es_prestamo: es_prestamo || 0,
                incrementoBono
            });

            return res.status(201).json({ mensaje: "Transacción registrada exitosamente." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al procesar la transacción." });
        }
    },

    listarHistorial: async (req, res) => {
        try {
            const historial = await TransaccionModel.listarHistorial();
            return res.status(200).json(historial);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al obtener el historial." });
        }
    },

    listarPorSemestre: async (req, res) => {
        try {
            const { num } = req.params;
            const transacciones = await TransaccionModel.listarPorSemestre(num);
            return res.status(200).json(transacciones);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al filtrar por semestre." });
        }
    },

    obtenerPorUsuarioYFecha: async (req, res) => {
        try {
            const { usuarioId, fecha } = req.params;
            const detalle = await TransaccionModel.obtenerPorUsuarioYFecha(usuarioId, fecha);
            if (detalle.length === 0)
                return res.status(404).json({ mensaje: "No se encontraron transacciones para ese usuario en esa fecha." });
            return res.status(200).json(detalle);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al obtener el detalle." });
        }
    }
};

module.exports = TransaccionController;