const CopiaLibroModel = require('../models/copiaLibroModel');

const CopiaLibroController = {
    crear: async (req, res) => {
        try {
            const { codigo_barras, estado, Libroid } = req.body;
            if (!codigo_barras || estado === undefined || !Libroid)
                return res.status(400).json({ mensaje: "Faltan campos obligatorios." });
            const resultado = await CopiaLibroModel.crear(codigo_barras, estado, Libroid);
            return res.status(201).json({ mensaje: "Copia registrada exitosamente.", idCopia: resultado.insertId });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al registrar la copia." });
        }
    },

    obtenerPorLibro: async (req, res) => {
        try {
            const { libroid } = req.params;
            const copias = await CopiaLibroModel.obtenerPorLibro(libroid);
            return res.status(200).json(copias);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al obtener las copias." });
        }
    },

    deshabilitar: async (req, res) => {
        try {
            const { id } = req.params;
            const copia = await CopiaLibroModel.buscarPorId(id);
            if (!copia) return res.status(404).json({ mensaje: "Copia no encontrada." });
            await CopiaLibroModel.deshabilitar(id);
            return res.status(200).json({ mensaje: "Copia deshabilitada exitosamente." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al deshabilitar la copia." });
        }
    }
};

module.exports = CopiaLibroController;