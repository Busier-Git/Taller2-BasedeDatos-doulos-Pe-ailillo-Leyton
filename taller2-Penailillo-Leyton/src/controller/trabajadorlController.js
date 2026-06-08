const TrabajadorlModel = require('../models/trabajadorlModel');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'mi_clave_secreta_super_segura_123';

const TrabajadorlController = {
    registrar: async (req, res) => {
        try {
            const { bono, contrasenia, correo, estado, nombre, rut, sueldo, Rolid } = req.body;
            if (!contrasenia || !correo || !rut || !nombre)
                return res.status(400).json({ mensaje: "Faltan campos obligatorios." });

            const existe = await TrabajadorlModel.buscarPorCorreo(correo);
            if (existe) return res.status(400).json({ mensaje: "El correo ya está registrado." });

            await TrabajadorlModel.crear(bono || 0, contrasenia, correo, estado || 1, nombre, rut, sueldo || 0, Rolid);
            return res.status(201).json({ mensaje: "Trabajador registrado exitosamente." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al registrar." });
        }
    },

    login: async (req, res) => {
        try {
            const { correo, contrasenia } = req.body;
            if (!correo || !contrasenia)
                return res.status(400).json({ mensaje: "Correo y contraseña son obligatorios." });

            const trabajador = await TrabajadorlModel.buscarPorCorreo(correo);
            if (!trabajador || trabajador.contrasenia !== contrasenia)
                return res.status(401).json({ mensaje: "Credenciales incorrectas." });

            const token = jwt.sign(
                { id: trabajador.id, correo: trabajador.correo, rol: trabajador.Rolid },
                JWT_SECRET,
                { expiresIn: '2h' }
            );
            return res.status(200).json({ mensaje: "Autenticación exitosa.", token });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno en el login." });
        }
    },

    listar: async (req, res) => {
        try {
            const trabajadores = await TrabajadorlModel.listar();
            return res.status(200).json(trabajadores);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al listar los trabajadores." });
        }
    },

    obtenerMayorBono: async (req, res) => {
        try {
            const trabajador = await TrabajadorlModel.obtenerMayorBono();
            if (!trabajador) return res.status(404).json({ mensaje: "No se encontraron trabajadores." });
            return res.status(200).json(trabajador);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al obtener el trabajador con mayor bono." });
        }
    },

    actualizarSueldo: async (req, res) => {
        try {
            const { id } = req.params;
            const { sueldo } = req.body;
            if (!sueldo) return res.status(400).json({ mensaje: "El nuevo sueldo es obligatorio." });
            await TrabajadorlModel.actualizarSueldo(id, sueldo);
            return res.status(200).json({ mensaje: "Sueldo actualizado exitosamente." });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ mensaje: "Error interno al actualizar el sueldo." });
        }
    }
};

module.exports = TrabajadorlController;