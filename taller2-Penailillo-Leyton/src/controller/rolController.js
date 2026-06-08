const RolModel = require('../models/rolModel');

const RolController = {
    crear: async (req, res) => {
        try {
            const { nombre } = req.body;
            if (!nombre) return res.status(400).json({ mensaje: "El nombre del rol es obligatorio." });
            await RolModel.crear(nombre);
            return res.status(201).json({ mensaje: "Rol creado exitosamente." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al crear el rol." });
        }
    },

    listar: async (req, res) => {
        try {
            const roles = await RolModel.listar();
            return res.status(200).json(roles);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al listar los roles." });
        }
    }
};

module.exports = RolController;